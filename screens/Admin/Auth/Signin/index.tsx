import React, { useEffect } from 'react'
import { useNavigate } from '@/lib/router'
import { useFormik } from 'formik'
import toast from 'react-hot-toast'
import UIInputWrapper from '../../../../components/ui/InputWrapper'
import UILabel from '../../../../components/ui/Label'
import UIInput from '../../../../components/ui/Input'
import UIButton from '../../../../components/ui/Button'
import { useAppDispatch } from '../../../../hooks/useAppDispatch'
import { loginSchema } from '../../../../validations/user'
import { deleteUserState, setUserState } from '../../../../slices/auth'
import { USER_ROLES } from '../../../../enums/roles'
import { loginUser } from '../../../../services/auth.service'
import axiosClient from '../../../../api/client'

const AdminSignInPage: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  useEffect(() => {
    localStorage.clear()
    dispatch(deleteUserState())
  }, [dispatch])

  const provider = 'email'
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: '',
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
          role: USER_ROLES.super_admin
        })
        toast.dismiss(toastId)
        action.resetForm()
        if (status === 200 && data?.message) {
          toast.success(data?.message)
        } else if (status === 200 && data?.user?.id) {
          toast.success('Admin login successful')
          localStorage.setItem('token', data?.session?.access_token)
          axiosClient.defaults.headers.common.Authorization = `Bearer ${data?.session?.access_token}`
          dispatch(setUserState(data))
          navigate('/admin-panel/dashboard')
        } else {
          toast.error('Something went wrong')
        }
      }
    })
  return (
    <section>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <div className='pt-8 pb-12 md:pb-20'>
          <h1 className='mb-4 text-center text-4xl font-bold'>Admin Sign in</h1>
          {/* Form */}
          <div className='mx-auto max-w-sm'>
            <div className='block p-2 md:p-5 bg-white border border-primary-200 rounded-3xl shadow-lg'>
              <form onSubmit={handleSubmit}>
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
                    <span className='block text-sm text-red-600'>
                      {errors.email}
                    </span>
                  )}
                </UIInputWrapper>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminSignInPage
