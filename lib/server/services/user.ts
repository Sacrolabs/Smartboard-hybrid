import { Provider, Session, User, WeakPassword } from '@supabase/supabase-js'
import supabaseClient from '../supabase'
import { UserLogin, UserRegister, DbUser } from '../interfaces'
import {
  getUserDetailsbyEmail,
  saveDbUser,
  getUserDetails,
  getAuthedUserDetails,
} from '../db'
import { Providers, UserRoles } from '../enums'
import { comparePassword } from '../password'

export const registerUser = async (body: UserRegister) => {
  const { provider, role } = body

  if (!Object.values(UserRoles).includes(role as UserRoles)) {
    throw new Error('Invalide user role.')
  }
  let data: any
  let userData: DbUser | undefined
  switch (provider) {
    case Providers.Email:
      data = await registerUsingMail(body)
      break
    case Providers.Phone:
      data = await registerUsingPhone(body)
    default:
      throw new Error("couldn't find provider. please select a provider")
  }
  if (data.user.id !== null && data.user.id !== undefined) {
    const dbBody: DbUser = body as DbUser
    dbBody.auth_id = data.user.id
    userData = (await saveDbUser(dbBody)) as DbUser
  }

  return userData
}

export const loginUser = async (body: UserLogin) => {
  const { email, provider, role } = body

  if (!Object.values(UserRoles).includes(role as UserRoles)) {
    throw new Error('Invalide user role.')
  }
  let user_data: any
  if (provider === Providers.Email) {
    user_data = await getUserDetailsbyEmail(email as string)
    if (role !== user_data[0].role) {
      throw new Error(
        `Only ${user_data[0].role.replace(/_/g, ' ')} users are allowed.`,
      )
    }
  }

  let data:
    | {
        user: User
        session: Session
        weakPassword?: WeakPassword
      }
    | {
        user: null
        session: null
        weakPassword?: null
      }
    | any

  switch (provider) {
    case Providers.Email:
      data = await logInUsingMail(body)
      break
    case Providers.Phone:
      data = await logInUsingPhoneOTP(body)
      break
    case Providers.Facebook:
    case Providers.Google:
      data = await logInUsingSocialMedia(provider as Provider)
      return data
    default:
      data = await logInUsingMail(body)
      break
  }

  const { password, ...userWithoutPassword } = user_data[0]
  delete data.session.user
  return {
    user: userWithoutPassword,
    session: data.session,
  }
}

const registerUsingMail = async (params: UserRegister) => {
  const { email, password } = params
  const { data, error } = await supabaseClient.auth.signUp({
    email: email as string,
    password: password as string,
  })
  if (error) {
    throw new Error(error.message)
  }
  return data
}

const registerUsingPhone = async (params: UserRegister) => {
  const { phone_num, password } = params
  const { data, error } = await supabaseClient.auth.signUp({
    phone: phone_num as string,
    password: password as string,
  })
  if (error) {
    throw new Error(error.message)
  }
  return data
}

const logInUsingMail = async (params: UserLogin) => {
  const { email, password } = params
  const userData = await getUserDetailsbyEmail(email as string)
  const passwordMatch = await comparePassword(
    password,
    userData[0].password as string,
  )

  if (passwordMatch) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: email as string,
      password,
    })
    if (error) {
      throw new Error(error.message)
    }
    return data
  }
  throw new Error('Wrong password')
}

const logInUsingPhoneOTP = async (params: UserLogin) => {
  const { phone_num } = params
  const { data, error } = await supabaseClient.auth.signInWithOtp({
    phone: phone_num as string,
  })
  if (error) {
    throw new Error(error.message)
  }
  return data
}

const logInUsingSocialMedia = async (provider: Provider) => {
  const { data, error } = await supabaseClient.auth.signInWithOAuth({ provider })
  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const getUserSession = async (url: string) => {
  const fragment = url.split('#')[1]
  const params = new URLSearchParams(fragment)

  const accessToken = params.get('access_token')
  const expiresAt = params.get('expires_at')
  const expiresIn = params.get('expires_in')
  const refreshToken = params.get('refresh_token')
  const tokenType = params.get('token_type')

  const authedUser: any = await getAuthedUserDetails(accessToken as string)
  let userData: DbUser | undefined

  if (authedUser.id !== null && authedUser.id !== undefined) {
    const user_data = await getUserDetails(authedUser.id)
    if (user_data instanceof Error) {
      const dbBody: DbUser = {
        name: authedUser.user_metadata.name,
        email: authedUser.email,
        password: null,
        phone_num: authedUser.phone || null,
        auth_id: authedUser.id,
        provider: authedUser.app_metadata.provider,
        role: authedUser.role,
      }
      dbBody.auth_id = authedUser.id
      userData = (await saveDbUser(dbBody)) as DbUser
    } else {
      userData = user_data[0] as unknown as DbUser
    }
  }
  const session = {
    accessToken,
    tokenType,
    expiresIn,
    expiresAt,
    refreshToken,
  }
  return { user: userData, session }
}

export const fetchUserDetails = async (auth_id: string) => {
  const user = await getUserDetails(auth_id)
  return user
}

export const listUser = async (user_role: string, user_id?: string) => {
  if (user_role !== UserRoles.SUPER_ADMIN) {
    throw new Error('You are not authorized to perform this action')
  }

  const userIdString = typeof user_id === 'string' ? user_id : undefined

  const { data, error } = userIdString
    ? await supabaseClient.from('users').select().eq('id', userIdString)
    : await supabaseClient.from('users').select('*')

  if (error) {
    throw new Error(error.message)
  } else if (data.length > 0) {
    const sanitizedData = data.map(({ password, ...rest }) => rest)
    return sanitizedData
  } else {
    throw new Error('No user found for provided auth_id')
  }
}
