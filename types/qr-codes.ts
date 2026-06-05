export interface FetchQrCodesBoardsParams {
  offset: number
  limit: number
  like?: string
}

export interface ICreateQrCodes {
  quantity: string | number
  domain: string
}

export interface IQRCodesData {
  sr_num: number
  id: string
  title: string | null
  link: string
  active: boolean
  mapped: boolean
  user_id: string | null
  created_at: string
  updated_at: string | null
  activation_code: string
  shipped: boolean
  order_id: string | null
  can_create_form: boolean
  redirect_url?: string | null
  form_configurations: FormConfiguration[]
}

export interface FormConfiguration {
  id: string
  form: boolean
  name: boolean
  email: boolean
  phone: boolean
  title: string | null
  board_id: string
  created_at: string
  updated_at: string | null
  name_label: string | null
  email_label: string | null
  phone_label: string | null
  redirect_url: string | null
}
