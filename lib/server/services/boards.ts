import { randomBytes } from 'crypto'
import ShortUniqueId from 'short-unique-id'
import supabaseClient from '../supabase'
import { UserRoles } from '../enums'
import { AppError } from '../auth'
import {
  saveConfig,
  setRedirectUrl,
  updateFormConfig,
} from './formConfig'

const { randomUUID } = new ShortUniqueId()

interface InsertBoardParams {
  id: string
  link: string
  activation_code: string
}

const insertIntoBoards = async (params: InsertBoardParams) => {
  const { id, link, activation_code } = params
  const { data, error } = await supabaseClient
    .from('boards')
    .insert({ id, link, activation_code })
    .select()

  if (error) {
    throw new Error(error.message)
  } else {
    await saveConfig({ board_id: data[0].id })
    return data[0]
  }
}

export const createBoards = async (params: {
  domain: string
  quantity: number
  user_role: string
}) => {
  const { domain, quantity, user_role } = params

  if (user_role !== UserRoles.SUPER_ADMIN) {
    throw new Error('Access Restricted')
  }

  let url: string
  if (domain.endsWith('/')) {
    url = domain.slice(0, -1)
  } else {
    url = domain
  }

  const data: any[] = []
  for (let i = 0; i < quantity; i++) {
    const uuid = randomUUID(5)
    const boardId = `sb_${uuid}`
    const boardLink = `${url}/board/${boardId}`
    const activationCode = randomBytes(3).toString('hex').toUpperCase()
    // eslint-disable-next-line no-await-in-loop
    const createdBoard = await insertIntoBoards({
      id: boardId,
      link: boardLink,
      activation_code: activationCode,
    })
    data.push(createdBoard)
  }
  return data
}

export const fetchBoards = async (
  user_id?: string | null,
  board_id?: string,
  from?: number,
  to?: number,
  like?: string,
) => {
  let query = supabaseClient.from('boards').select(
    `
      *,
      form_configurations(*)
    `,
    { count: 'exact' },
  )

  if (board_id) {
    query = query.eq('id', board_id)
  } else if (user_id) {
    query = query.eq('user_id', user_id)
  }
  if (like) {
    query = query.like('id', `%${like}%`)
  }
  if (from !== undefined && to !== undefined) {
    query = query.range(from, to)
  }
  query = query.order('sr_num', { ascending: true })

  const { data, error, count } = await query

  if (error) {
    throw new Error(error.message)
  }

  return board_id ? data : user_id ? data : { data, total_count: count }
}

export const listBoards = async (params: {
  user_id: string
  user_role: string
  like?: string
  limit?: number
  offset?: number
}) => {
  const { user_id, user_role, like, limit, offset } = params

  const defaultLimit = 10
  const defaultOffset = 0

  const from = offset ?? defaultOffset
  const to = (limit ?? defaultLimit) + from - 1

  const userId = user_role === UserRoles.SUPER_ADMIN ? undefined : user_id
  return fetchBoards(userId, undefined, from, to, like)
}

export const listPublicBoard = async (board_id: string) => {
  return fetchBoards(undefined, board_id)
}

export const allotBoard = async (params: {
  board_id: string
  user_id: string
}) => {
  const { board_id, user_id } = params
  const { data, error } = await supabaseClient
    .from('boards')
    .update({ user_id, mapped: true })
    .eq('id', board_id)
    .select()
  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const activateBoard = async (params: {
  user_id: string
  activation_code: string
  board_id: string
}) => {
  const { user_id, activation_code, board_id } = params
  const board_data = (await fetchBoards(user_id, board_id)) as any[]

  const user_match: boolean = user_id === board_data[0].user_id
  if (!user_match) {
    throw new AppError('User credentials mismatch', 403)
  }

  const code_match: boolean = activation_code === board_data[0].activation_code
  if (!code_match) {
    throw new Error('Invalid activation code')
  }

  const { data, error } = await supabaseClient
    .from('boards')
    .update({ active: code_match })
    .eq('id', board_id)
    .select()
  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const updateBoard = async (params: {
  board_id: string
  shipped?: boolean
  title?: string | null
  user_role: string
  can_create_form?: boolean
  order_id?: string
  redirect_url?: string
}) => {
  const {
    board_id,
    shipped,
    title,
    user_role,
    can_create_form,
    order_id,
    redirect_url,
  } = params

  const board = (await fetchBoards(null, board_id)) as any[]

  if (redirect_url) {
    await setRedirectUrl(board_id, redirect_url)
  }

  const { data, error } =
    user_role === UserRoles.SUPER_ADMIN
      ? await supabaseClient
          .from('boards')
          .update({
            title: title ?? board[0].title,
            shipped: shipped ?? board[0].shipped,
            order_id: order_id ?? board[0].order_id,
            can_create_form: can_create_form ?? board[0].can_create_form,
          })
          .eq('id', board_id).select(`
        *,
        form_configurations(*)
      `)
      : await supabaseClient
          .from('boards')
          .update({ title })
          .eq('id', board_id).select(`
        *,
        form_configurations(*)
      `)

  if (error) {
    throw new Error(error.message)
  }

  const updatedForm = await updateFormConfig(
    can_create_form ?? board[0].can_create_form,
    board_id,
  )
  if (updatedForm.length > 0) {
    const updatedBoardData = data.map((boardItem) => ({
      ...boardItem,
      form_configurations: updatedForm,
    }))
    return updatedBoardData
  }
  throw new Error('something went wrong')
}
