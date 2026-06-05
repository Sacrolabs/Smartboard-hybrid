import { isAxiosError } from 'axios'
import axiosClient from '../api/client'
import { ILead } from '../types/leads'

export const updateConfigurations = async (values: ILead) => {
  try {
    const res = await axiosClient.post('/form/update-configuration/', values)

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

export const getConfigurations = async (boardId: string) => {
  try {
    const res = await axiosClient.get(`/form/fetch-configuration/${boardId}`)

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
