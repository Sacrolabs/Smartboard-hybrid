import { isAxiosError } from 'axios'
import axiosClient from '../api/client'
import { FetchQrCodesBoardsParams } from '../types/qr-codes'

export const getQrCodesBoardsDataAdmin = async ({
  offset,
  limit,
  like
}: FetchQrCodesBoardsParams) => {
  try {
    const res = await axiosClient.get('/boards/fetch/', {
      params: {
        offset,
        limit,
        like
      }
    })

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

export const getQrCodesBoardsData = async () => {
  try {
    const res = await axiosClient.get('/boards/fetch')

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
