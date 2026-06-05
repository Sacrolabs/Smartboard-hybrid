import * as yup from 'yup'
import { phoneRegExp } from '../utils/regex'

export const leadsConfigurationsSchema = () =>
  yup.object().shape({
    redirect_url: yup
      .string()
      .min(2, 'Please enter correct URL!')
      .required('Please enter a URL!')
  })

export const leadsCaptureValidationSchema = (
  name?: boolean,
  email?: boolean,
  phone?: boolean
) =>
  yup.object().shape({
    name: name
      ? yup
          .string()
          .min(3, 'Too Short')
          .matches(/^(?!\d)\w+/, 'First word should not be numeric')
          .required('Name is required')
      : yup.string().notRequired(),
    email: email
      ? yup
          .string()
          .email('Invalid email address')
          .min(5, 'Too Short')
          .required('Email is required')
      : yup.string().notRequired(),
    phone: phone
      ? yup
          .string()
          .matches(phoneRegExp, 'Phone Number is not valid')
          .max(17, 'Phone Number must be at most 17 characters')
          .required('Phone Number is a required field')
      : yup.string().notRequired()
  })
