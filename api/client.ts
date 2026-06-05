import axios from 'axios'
import baseURL from './base'

const axiosClient = axios.create({
  baseURL,
  timeout: 15000
})

export default axiosClient
