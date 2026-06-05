import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from '@/lib/router'
import { useFormik } from 'formik'
import { Checkbox, Field, Label } from '@headlessui/react'
import UIInputWrapper from '../../components/ui/InputWrapper'
import UIInput from '../../components/ui/Input'
import UILabel from '../../components/ui/Label'
import { leadsCaptureValidationSchema } from '../../validations/lead'
import UIButton from '../../components/ui/Button'
import { ILead } from '../../types/leads'
import { saveCapturedLead } from '../../services/leads.service'
import { OmitFormValues } from '../../types/form'

const LeadsCapture: React.FC<ILead> = ({
  id,
  title,
  name,
  email,
  phone,
  name_label,
  email_label,
  phone_label,
  redirect_url,
  has_consent
}) => {
  const navigate = useNavigate()
  const [leadAnswered, setLeadAnswered] = useState(false)

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      has_consent
    },
    validationSchema: leadsCaptureValidationSchema(name, email, phone),
    onSubmit: async (values) => {
      if (id) {
        const toastId = toast.loading('Saving...')

        const filteredValues = Object.fromEntries(
          Object.entries(values).filter(([key, value]) => {
            const typedKey = key as keyof OmitFormValues
            return value !== formik.initialValues[typedKey]
          })
        )

        const { status } = await saveCapturedLead({
          form_id: id,
          has_consent: filteredValues.has_consent as boolean,
          ...filteredValues
        })

        toast.dismiss(toastId)
        if (status === 401) {
          navigate('/signin')
          localStorage.clear()
          toast.error('Session expired.')
        } else if (status === 200) {
          setLeadAnswered(true)
          setTimeout(() => {
            window.location.replace(redirect_url)
          }, 500)
        } else {
          toast.error('Unable to save data.')
          setLeadAnswered(false)
        }
      }
    }
  })

  if (leadAnswered) {
    return (
      <div className='w-full max-w-md px-4 my-3 mx-auto bg-green-50 border-l-4 border-green-400 p-4 mb-6'>
        <p className='text-lg font-semibold text-green-700'>
          Thank you for reaching out!
        </p>
        <p className='text-gray-700'>
          We have received your message and will respond within 24 hours.
        </p>
      </div>
    )
  }
  return (
    <form
      className='w-full max-w-md px-4 my-3 mx-auto'
      onSubmit={formik.handleSubmit}
    >
      {title && <h2 className='text-xl font-bold mb-4'>{title}</h2>}

      {name && (
        <UIInputWrapper>
          <UILabel htmlFor='name'>{name_label}</UILabel>
          <UIInput
            id='name'
            type='text'
            name='name'
            required
            onChange={formik.handleChange}
            value={formik.values.name}
            onBlur={formik.handleBlur}
          />
          {formik.errors.name && formik.touched.name && (
            <span className='block text-sm text-red-600'>
              {formik.errors.name}
            </span>
          )}
        </UIInputWrapper>
      )}

      {email && (
        <UIInputWrapper>
          <UILabel htmlFor='email'>{email_label}</UILabel>
          <UIInput
            id='email'
            type='email'
            name='email'
            required
            onChange={formik.handleChange}
            value={formik.values.email}
            onBlur={formik.handleBlur}
          />
          {formik.errors.email && formik.touched.email && (
            <span className='block text-sm text-red-600'>
              {formik.errors.email}
            </span>
          )}
        </UIInputWrapper>
      )}

      {phone && (
        <UIInputWrapper>
          <UILabel htmlFor='phone'>{phone_label}</UILabel>
          <UIInput
            id='phone'
            type='text'
            name='phone'
            required
            onChange={formik.handleChange}
            value={formik.values.phone}
            onBlur={formik.handleBlur}
          />
          {formik.errors.phone && formik.touched.phone && (
            <span className='block text-sm text-red-600'>
              {formik.errors.phone}
            </span>
          )}
        </UIInputWrapper>
      )}

      <UIInputWrapper>
        <Field className='flex items-center gap-2'>
          <Checkbox
            checked={formik.values.has_consent}
            onChange={(e) => formik.setFieldValue('has_consent', e)}
            className='group block size-4 rounded border bg-white data-[checked]:bg-blue-500'
          >
            <svg
              className='stroke-white opacity-0 group-data-[checked]:opacity-100 min-w-[14px] min-h-[14px]'
              viewBox='0 0 14 14'
              fill='none'
            >
              <path
                d='M3 8L6 11L11 3.5'
                strokeWidth={2}
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </Checkbox>
          <Label className='text-primary-600 text-sm'>
            I have read and understand the privacy and cookies policy, and I
            agree to receive personalized commercial communications.
          </Label>
        </Field>
      </UIInputWrapper>

      <div className='w-full max-w-md px-4 my-3 mx-auto flex gap-2 md:max-w-screen-lg'>
        <UIButton type='submit'>Submit</UIButton>
        <UIButton
          className='bg-gray-200 text-primary-800'
          type='button'
          onClick={() => window.location.replace(redirect_url)}
        >
          Skip
        </UIButton>
      </div>
    </form>
  )
}

export default LeadsCapture
