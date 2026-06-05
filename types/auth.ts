import { USER_ROLES } from '../enums/roles'

export interface UserCredentials {
  name?: string
  email?: string
  phoneNumber?: string
  password: string
  provider?: string
  role?: USER_ROLES
}
