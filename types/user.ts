export interface User {
  [key: string]: string
}

export interface AuthState {
  isLoading: boolean
  error: string | null | undefined
  user: User | null
}
