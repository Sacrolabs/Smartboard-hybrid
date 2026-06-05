import * as yup from 'yup'
import { phoneRegExp } from '../utils/regex'

// add global method to check password strength

export const registerSchema = (provider: string) =>
  yup.object().shape({
    name: yup.string().min(2, 'Too Short').required('Name is a required field'),
    email:
      provider === 'email'
        ? yup
            .string()
            .email('Email is not valid')
            .required('Email is a required field')
        : yup.string().notRequired(),
    phoneNumber:
      provider === 'phone'
        ? yup
            .string()
            .matches(phoneRegExp, 'Phone Number is not valid')
            .max(17, 'Phone Number must be at most 17 characters')
            .required('Phone Number is a required field')
        : yup.string().notRequired(),
    password: yup
      .string()
      .required('Please Enter your password')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
        'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character'
      ),
    confirm: yup
      .string()
      .oneOf([yup.ref('password')], 'Passwords do not match')
      .required('Please confirm your password')
  })

export const loginSchema = (provider: string) =>
  yup.object().shape({
    email:
      provider === 'email'
        ? yup
            .string()
            .email('Email is not valid')
            .required('Email is a required field')
        : yup.string().notRequired(),
    phoneNumber:
      provider === 'phone'
        ? yup
            .string()
            .matches(phoneRegExp, 'Phone Number is not valid')
            .max(17, 'Phone Number must be at most 17 characters')
            .required('Phone Number is a required field')
        : yup.string().notRequired(),
    password: yup.string().required('Please Enter your password')
  })
