import React, { useEffect, useState } from 'react'
import { DevicePhoneMobileIcon, EnvelopeIcon } from '@heroicons/react/16/solid'
import { useFormik } from 'formik'
import toast from 'react-hot-toast'
import PhoneInput, { Value } from 'react-phone-number-input'
import { useNavigate } from '@/lib/router'
import UIInputWrapper from '../ui/InputWrapper'
import UILabel from '../ui/Label'
import UIInput from '../ui/Input'
import UIButton from '../ui/Button'
import axiosClient from '../../api/client'
import { loginSchema } from '../../validations/user'
import { loginUser } from '../../services/auth.service'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { deleteUserState, setUserState } from '../../slices/auth'
import { USER_ROLES } from '../../enums/roles'

interface ISignIn {
  redirectTo?: string
}

const SignIn: React.FC<ISignIn> = ({ redirectTo }) => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  useEffect(() => {
    localStorage.clear()
    dispatch(deleteUserState())
  }, [dispatch])

  const [provider, setProvider] = useState('email')
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue
  } = useFormik({
    initialValues: {
      email: '',
      phoneNumber: '',
      password: ''
    },
    validationSchema: loginSchema(provider),
    validateOnBlur: true,
    onSubmit: async (values, action) => {
      const toastId = toast.loading('Logging in...')
      const { email, password } = values
      const { status, data } = await loginUser({
        email,
        password,
        provider,
        role: USER_ROLES.authed_user
      })
      toast.dismiss(toastId)
      if (status === 200 && data?.message) {
        toast.success(data?.message)
        if (data?.message === 'Wrong password') {
          action.setFieldError('password', 'Please Enter Correct Password')
        }
      } else if (status === 200 && data?.user?.id) {
        toast.success('User login successful')
        localStorage.setItem('token', data?.session?.access_token)
        axiosClient.defaults.headers.common.Authorization = `Bearer ${data?.session?.access_token}`
        dispatch(setUserState(data))
        navigate(redirectTo || '/')
      } else {
        toast.error('Something went wrong')
      }
    }
  })

  const handlePhoneChange = (value: Value) => {
    setFieldValue('phoneNumber', value)
  }
  return (
    <div className='block p-2 md:p-5 bg-white border border-primary-200 rounded-3xl shadow-lg'>
      <form onSubmit={handleSubmit}>
        {provider === 'phone' ? (
          <UIInputWrapper>
            <UILabel htmlFor='phoneNumber'>
              Phone number <span className='text-red-600'>*</span>
            </UILabel>
            <PhoneInput
              international
              countryCallingCodeEditable={false}
              defaultCountry='NZ'
              id='phoneNumber'
              type='text'
              placeholder='Enter your Phone Number'
              name='phoneNumber'
              required
              onChange={handlePhoneChange}
              value={values.phoneNumber}
              onBlur={handleBlur}
              numberInputProps={{
                className:
                  'mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-1.5 px-3 text-sm/6 text-primary-800 focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
                'data-headlessui-state': ''
              }}
            />
            {errors.phoneNumber && touched.phoneNumber && (
              <span className='block text-sm text-red-600'>
                {errors.phoneNumber}
              </span>
            )}
          </UIInputWrapper>
        ) : (
          <UIInputWrapper>
            <UILabel htmlFor='email'>
              Email <span className='text-red-600'>*</span>
            </UILabel>
            <UIInput
              id='email'
              type='email'
              placeholder='Enter your email address'
              name='email'
              required
              onChange={handleChange}
              value={values.email}
              onBlur={handleBlur}
            />
            {errors.email && touched.email && (
              <span className='block text-sm text-red-600'>{errors.email}</span>
            )}
          </UIInputWrapper>
        )}

        <UIInputWrapper>
          <UILabel htmlFor='password'>
            Password <span className='text-red-600'>*</span>
          </UILabel>
          <UIInput
            id='password'
            type='password'
            placeholder='Enter your password'
            name='password'
            required
            onChange={handleChange}
            value={values.password}
            autoComplete='off'
            onBlur={handleBlur}
          />
          {errors.password && touched.password && (
            <span className='block text-sm text-red-600'>
              {errors.password}
            </span>
          )}
        </UIInputWrapper>
        <UIInputWrapper className='text-center'>
          <UIButton type='submit'>Sign in</UIButton>
        </UIInputWrapper>
      </form>
      <div className='flex justify-around py-2'>
        {provider ? (
          <EnvelopeIcon
            role='button'
            className='flex items-center justify-center w-9 h-9 p-2 text-xs font-medium text-primary-800 border border-primary-300 rounded-lg'
            onClick={() => setProvider('email')}
          />
        ) : (
          <DevicePhoneMobileIcon
            role='button'
            className='flex items-center justify-center w-9 h-9 p-2 text-xs font-medium text-primary-800 border border-primary-300 rounded-lg'
            onClick={() => setProvider('phone')}
          />
        )}
        <svg
          role='button'
          onClick={() => toast.success('Coming soon!')}
          className='flex items-center justify-center w-9 h-9 p-2 text-xs font-medium text-primary-800 border border-primary-300 rounded-lg'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 488 512'
        >
          <path d='M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z' />
        </svg>
        <svg
          role='button'
          onClick={() => toast.success('Coming soon!')}
          className='flex items-center justify-center w-9 h-9 p-2 text-xs font-medium text-primary-800 border border-primary-300 rounded-lg'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 512 512'
        >
          <path d='M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z' />
        </svg>
      </div>
    </div>
  )
}

export default SignIn
