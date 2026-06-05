export interface User {
  name?: string
  email?: string
  password: string | null
  phone_num?: string
  provider: string
  role: string
  subscription_type?: string
}

export interface DbUser extends User {
  auth_id: string
  created_at?: string
  updated_at?: string | null
}

export interface UserRegister extends User {}

export interface UserLogin {
  email?: string
  phone_num?: string
  password: string
  role: string
  provider: string
}

export interface CreateBoardInterface {
  domain: string
  quantity: number
  user_role: string
}

export interface ActivateBoardInterface {
  user_id: string
  board_id: string
  activation_code: string
}

export interface AllotBoardInterface {
  user_id: string
  board_id: string
}

export interface UpdateBoardInterface {
  title?: string | null
  shipped?: boolean
  board_id: string
  user_role: string
  order_id?: string
  can_create_form?: boolean
  redirect_url?: string
}

export interface FormConfiguraions {
  user_role: string
  board_id: string
  created_at: string | null
  email: boolean | null
  email_label: string | null
  form: boolean | null
  id: string
  name: boolean | null
  name_label: string | null
  phone: boolean | null
  phone_label: string | null
  redirect_url: string | null
  title: string
  updated_at: string | null
}

export interface AuthContext {
  user_id: string
  user_role: string
  auth_id: string
}
