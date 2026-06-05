import { isAxiosError } from 'axios'
import { createAsyncThunk } from '@reduxjs/toolkit'
import axiosClient from '../api/client'

export const fetchUserDetails = createAsyncThunk(
  '/user/fetch-user-details',
  async (token: string) => {
    try {
      const res = await axiosClient.get('/user/fetch-user-details', {
        headers: {
          Authorization: `Bearer ${token}`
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
)
