import { isAxiosError } from 'axios'
import axiosClient from '../api/client'

export const createQrCodes = async (values: {
  quantity: number
  domain: string
}) => {
  try {
    const res = await axiosClient.post('/boards/create', values)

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

export const updateFields = async (values: {
  board_id: string
  shipped?: boolean
  can_create_form?: boolean
  order_id?: string
  redirect_url?: string
}) => {
  try {
    const res = await axiosClient.patch('/boards/update', values)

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
