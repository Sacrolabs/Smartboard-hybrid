import { isAxiosError } from 'axios'
import axiosClient from '../api/client'

export const getUserList = async () => {
  try {
    const res = await axiosClient.get('/user/list')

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
