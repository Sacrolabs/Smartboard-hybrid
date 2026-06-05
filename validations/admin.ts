import * as yup from 'yup'

export const createQRCodesSchema = yup.object().shape({
  quantity: yup
    .number()
    .positive('The Number should be greater than 0')
    .required('Number of QR Codes is a required field'),
  domain: yup.string().required('Domain is a required field')
})
