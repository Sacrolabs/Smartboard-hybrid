import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from '@/lib/router'
import { useFormik } from 'formik'
import PhoneInput, { Value } from 'react-phone-number-input'
import { DevicePhoneMobileIcon, EnvelopeIcon } from '@heroicons/react/16/solid'
import { registerSchema } from '../../validations/user'
import UIInputWrapper from '../ui/InputWrapper'
import UILabel from '../ui/Label'
import UIInput from '../ui/Input'
import UIButton from '../ui/Button'
import 'react-phone-number-input/style.css'
import { registerUser } from '../../services/auth.service'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { deleteUserState } from '../../slices/auth'
import { USER_ROLES } from '../../enums/roles'
import { useQuery } from '../../hooks/useQuery'

interface ISignUp {}

const SignUp: React.FC<ISignUp> = () => {
  const query = useQuery()
  const redirectTo = query.get('redirectTo')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [provider, setProvider] = useState('email')

  useEffect(() => {
    localStorage.clear()
    dispatch(deleteUserState())
  }, [dispatch])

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
      name: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirm: ''
    },
    validationSchema: registerSchema(provider),
    validateOnBlur: true,
    onSubmit: async (values, action) => {
      const toastId = toast.loading('Saving...')
      const { name, email, password } = values
      const { status, data } = await registerUser({
        name,
        email,
        password,
        provider,
        role: USER_ROLES.authed_user
      })
      toast.dismiss(toastId)
      action.resetForm()
      if (status === 200 && data?.message) {
        toast.success(data?.message)
      } else if (status === 200 && data?.id) {
        toast.success('User registered')
        navigate(redirectTo ? `/signin?redirectTo=${redirectTo}` : '/signin')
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
        <UIInputWrapper>
          <UILabel htmlFor='name'>
            Name <span className='text-red-600'>*</span>
          </UILabel>
          <UIInput
            id='name'
            type='text'
            placeholder='Enter your name'
            name='name'
            required
            onChange={handleChange}
            value={values.name}
            onBlur={handleBlur}
          />
          {errors.name && touched.name && (
            <span className='block text-sm text-red-600'>{errors.name}</span>
          )}
        </UIInputWrapper>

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

        <UIInputWrapper>
          <UILabel htmlFor='confirm'>
            Confirm password <span className='text-red-600'>*</span>
          </UILabel>
          <UIInput
            id='confirm'
            type='password'
            placeholder='Confirm your password'
            name='confirm'
            required
            onChange={handleChange}
            value={values.confirm}
            autoComplete='off'
            onBlur={handleBlur}
          />
          {errors.confirm && touched.confirm && (
            <span className='block text-sm text-red-600'>{errors.confirm}</span>
          )}
        </UIInputWrapper>

        <UIInputWrapper className='text-center'>
          <UIButton type='submit'>Sign up</UIButton>
        </UIInputWrapper>

        <div className='mt-3 text-center text-sm text-primary-500'>
          By creating an account, you agree to the{' '}
          <a
            className='underline'
            href='https://blazecode.io/terms-and-condition'
          >
            terms of service
          </a>{' '}
          and our{' '}
          <a className='underline' href='https://blazecode.io/privacy-policy'>
            privacy policy
          </a>
          .
        </div>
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

export default SignUp
