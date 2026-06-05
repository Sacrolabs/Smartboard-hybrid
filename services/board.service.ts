import { isAxiosError } from 'axios'
import axiosClient from '../api/client'

export const getBoard = async (boardId: string) => {
  try {
    const res = await axiosClient.get(`/boards/fetch-public-board/${boardId}`)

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

export const mapUser = async (boardId?: string) => {
  try {
    const res = await axiosClient.post('/boards/map-user', {
      board_id: boardId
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

export const activateBoard = async (
  activationCode: string,
  boardId: string
) => {
  try {
    const res = await axiosClient.post('/boards/activate', {
      activation_code: activationCode,
      board_id: boardId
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
