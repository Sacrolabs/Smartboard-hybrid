import { isAxiosError } from 'axios'
import axiosClient from '../api/client'
import { IFormLeadCapture } from '../types/form'

export const saveCapturedLead = async (values: IFormLeadCapture) => {
  try {
    const res = await axiosClient.post('/form-data/save', values)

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

export const getLeadData = async (form_id: string) => {
  try {
    const res = await axiosClient.get(`/form-data/list/${form_id}`)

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
