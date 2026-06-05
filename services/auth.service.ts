import { isAxiosError } from 'axios'
import axiosClient from '../api/client'
import { UserCredentials } from '../types/auth'

export const registerUser = async (credentials: UserCredentials) => {
  try {
    const res = await axiosClient.post('/user/register', credentials)

    return res
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      const { status, data } = error.response
      return { status, data }
    }
    console.error(error)
    return { status: null, data: null }
  }
}

export const loginUser = async (credentials: UserCredentials) => {
  try {
    const res = await axiosClient.post('/user/login', credentials)

    return res
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      const { status, data } = error.response
      return { status, data }
    }
    console.error(error)
    return { status: null, data: null }
  }
}
