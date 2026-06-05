export interface IUserList {
  id: string
  name: string
  email: string
  phone_num: string | null
  password: string | null
  role: 'super_admin' | 'authed_user' | 'authenticated'
  auth_id: string
  provider: string
  created_at: string
  updated_at: string | null
  subscription_type: string
}
