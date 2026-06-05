import { FormConfiguration } from './qr-codes'

export interface IBoard {
  activation_code?: string
  active?: boolean
  created_at?: string
  id?: string
  link?: string
  mapped?: boolean
  shipped?: boolean
  title?: string | null
  updated_at?: string | null
  user_id?: string | null
  form_configurations: FormConfiguration[]
}
