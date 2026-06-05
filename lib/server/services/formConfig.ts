import ShortUniqueId from 'short-unique-id'
import supabaseClient from '../supabase'
import { UserRoles } from '../enums'
import { FormConfiguraions } from '../interfaces'

const { randomUUID } = new ShortUniqueId()

export const saveConfig = async (params: { board_id: string }) => {
  const { board_id } = params
  const uuid = randomUUID(5)

  const { data, error } = await supabaseClient
    .from('form_configurations')
    .insert({ id: uuid, board_id })
    .select()
  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const fetchFormConfigByBoardId = async (board_id: string) => {
  const { data, error } = await supabaseClient
    .from('form_configurations')
    .select(
      `
        *,
        boards (can_create_form)
      `,
    )
    .eq('board_id', board_id)

  if (error) {
    throw new Error(error.message)
  } else if (data && data.length > 0) {
    const { board_id: bId, boards, ...restOfData } = data[0] as any
    const can_create_form = boards ? boards.can_create_form : null
    return { board_id: bId, can_create_form, ...restOfData }
  }
  return { message: 'No configurations found for the provided board_id' }
}

export const fetchFormConfigById = async (config_id: string) => {
  const { data, error } = await supabaseClient
    .from('form_configurations')
    .select()
    .eq('id', config_id)

  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const updateConfiguration = async (body: FormConfiguraions) => {
  const {
    id,
    email,
    email_label,
    name,
    name_label,
    phone,
    phone_label,
    redirect_url,
    title,
    form,
    user_role,
  } = body

  const form_configuration = await fetchFormConfigById(id)

  if (user_role === UserRoles.SUPER_ADMIN && form) {
    await supabaseClient
      .from('boards')
      .update({ can_create_form: form })
      .eq('id', form_configuration[0].board_id)
      .select()
  }

  const { data, error } = await supabaseClient
    .from('form_configurations')
    .update({
      title,
      email: form ? email : form,
      email_label,
      name: form ? name : form,
      name_label,
      phone: form ? phone : form,
      phone_label,
      redirect_url,
      form,
    })
    .eq('id', id)
    .select()
  if (error) {
    throw new Error(error.message)
  }
  return data
}

export const updateFormConfig = async (value: boolean, board_id: string) => {
  try {
    const updateFields = value
      ? { form: value }
      : { form: value, email: value, name: value, phone: value }

    const { data, error } = await supabaseClient
      .from('form_configurations')
      .update(updateFields)
      .eq('board_id', board_id)
      .select()

    if (error) throw new Error(error.message)
    return data
  } catch (error: any) {
    throw new Error(
      error.message ||
        'An error occurred while updating the form configurations.',
    )
  }
}

export const setRedirectUrl = async (
  board_id: string,
  redirect_url: string,
) => {
  const { data, error } = await supabaseClient
    .from('form_configurations')
    .update({ redirect_url })
    .eq('board_id', board_id)
    .select()

  if (error) {
    throw new Error(error.message)
  }
  return data[0]
}
