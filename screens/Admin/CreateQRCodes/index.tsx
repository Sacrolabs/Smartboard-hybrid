import React from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from '@/lib/router'
import { useFormik } from 'formik'
import UIInputWrapper from '../../../components/ui/InputWrapper'
import UILabel from '../../../components/ui/Label'
import UIInput from '../../../components/ui/Input'
import UIButton from '../../../components/ui/Button'
import { fullDomain } from '../../../utils/site-info'
import { createQRCodesSchema } from '../../../validations/admin'
import { ICreateQrCodes } from '../../../types/qr-codes'
import { createQrCodes } from '../../../services/qr-codes.service'

const initialValues: ICreateQrCodes = {
  quantity: '',
  domain: fullDomain
}

const CreateQrCodes: React.FC = () => {
  const navigate = useNavigate()

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: createQRCodesSchema,
      validateOnBlur: true,
      onSubmit: async ({ quantity, domain }: ICreateQrCodes, action) => {
        const toastId = toast.loading('Saving...')
        const { status, data } = await createQrCodes({
          quantity: Number(quantity),
          domain
        })

        toast.dismiss(toastId)
        action.resetForm()
        if (status === 401) {
          navigate('/admin-panel/signin')
          localStorage.clear()
          toast.error('Session expired.')
        } else if (status === 200 && data?.message) {
          toast.success(data?.message)
        } else if (status === 200 && data?.length > 0) {
          toast.success('QR codes created successfully.')
          navigate('/admin-panel/dashboard')
        } else {
          toast.error('Something went wrong')
        }
      }
    })

  return (
    <section>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <div className='mt-10 pb-12 md:pb-20'>
          <h1 className='mb-4 text-center text-4xl font-bold'>
            Create QR Codes
          </h1>
          {/* Form */}
          <div className='mx-auto max-w-sm'>
            <form onSubmit={handleSubmit}>
              <UIInputWrapper>
                <UILabel htmlFor='quantity'>
                  QR Codes <span className='text-red-600'>*</span>
                </UILabel>
                <UIInput
                  id='quantity'
                  type='text'
                  placeholder='Enter number of QR codes you want to create'
                  name='quantity'
                  required
                  onChange={handleChange}
                  value={values.quantity}
                  onBlur={handleBlur}
                />
                {errors.quantity && touched.quantity && (
                  <span className='block text-sm text-red-600'>
                    {errors.quantity}
                  </span>
                )}
              </UIInputWrapper>
              <UIInputWrapper className='text-center'>
                <UIButton type='submit'>Create QR Codes</UIButton>
              </UIInputWrapper>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CreateQrCodes
