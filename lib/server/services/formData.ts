import ShortUniqueId from 'short-unique-id'
import supabaseClient from '../supabase'

const { randomUUID } = new ShortUniqueId()

export const saveData = async (body: {
  email?: string | null
  form_id: string
  has_consent?: boolean | null
  name?: string | null
  phone?: number | null
}) => {
  const { email, name, phone, form_id, has_consent } = body
  const id = randomUUID(5)

  const { error, status, statusText } = await supabaseClient
    .from('form_data')
    .insert({ id, form_id, email, name, phone, has_consent })

  if (error) {
    throw new Error(error.message)
  }
  if (status === 201 && statusText === 'Created') {
    return { data: 'Data saved successfully' }
  }
  throw new Error('Something went wrong')
}

export const listData = async (form_id: string, data_id?: string) => {
  const { data, error } = data_id
    ? await supabaseClient.from('form_data').select().eq('id', data_id)
    : await supabaseClient.from('form_data').select().eq('form_id', form_id)

  if (error) {
    throw new Error(error.message)
  }
  return data
}
