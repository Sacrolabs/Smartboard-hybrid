import supabaseClient from './supabase'
import { hashPassword } from './password'
import { DbUser } from './interfaces'
import ShortUniqueId from 'short-unique-id'

const { randomUUID } = new ShortUniqueId()

export const saveDbUser = async (params: DbUser) => {
  const { name, email, password, phone_num, auth_id, provider, role } = params

  const hashedPassword = password ? await hashPassword(password) : null
  const id = randomUUID(5)

  const { data, error } = await supabaseClient
    .from('users')
    .insert({
      id,
      name,
      email: email as string,
      phone_num,
      password: hashedPassword,
      auth_id,
      provider,
      role,
    })
    .select()

  if (error) {
    throw new Error(error.message)
  } else {
    return data[0]
  }
}

export const getUserDetails = async (auth_id: string) => {
  const { data, error } = await supabaseClient
    .from('users')
    .select()
    .eq('auth_id', auth_id)

  if (error) {
    throw new Error(error.message)
  } else if (data.length > 0) {
    return data
  } else {
    return new Error('No user found for provided auth_id')
  }
}

export const getUserDetailsbyEmail = async (email: string) => {
  const { data, error } = await supabaseClient
    .from('users')
    .select()
    .eq('email', email)

  if (error) {
    throw new Error(error.message)
  } else if (data.length > 0) {
    return data
  } else {
    throw new Error('No user found for provided email')
  }
}

export const getAuthedUserDetails = async (token: string) => {
  const {
    data: { user },
    error,
  } = await supabaseClient.auth.getUser(token)

  if (error) {
    throw new Error(error.message)
  } else {
    return user
  }
}
