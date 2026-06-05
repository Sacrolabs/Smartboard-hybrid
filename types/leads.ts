export interface ILead {
  id?: string
  board_id?: string
  can_create_form?: boolean
  form: boolean
  title?: string
  name?: boolean
  email?: boolean
  phone?: boolean
  name_label?: string
  email_label?: string
  phone_label?: string
  redirect_url: string
  created_at?: string
  updated_at?: string | null
  form_flag?: boolean
  has_consent: boolean
}

export interface IFilledLeadData {
  id: string
  form_id: string
  email: string
  name: string
  phone: number
  created_at: string
  updated_at: string | null
  has_consent: boolean
}
