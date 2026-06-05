import { useFormik } from 'formik'
import { Switch } from '@headlessui/react'
import { useEffect } from 'react'
import { useNavigate, useParams } from '@/lib/router'
import toast from 'react-hot-toast'
import UILabel from '../../../components/ui/Label'
import UIInputWrapper from '../../../components/ui/InputWrapper'
import UIInput from '../../../components/ui/Input'
import UIButton from '../../../components/ui/Button'
import { updateConfigurations } from '../../../services/configurations.service'
import { leadsConfigurationsSchema } from '../../../validations/lead'
import { IEditBoardProps } from '../../../types/edit'

const LeadOptions: React.FC<IEditBoardProps> = ({
  leadConfigurations,
  setLeadConfigurations
}) => {
  const navigate = useNavigate()
  const { boardId } = useParams()

  const formik = useFormik({
    initialValues: leadConfigurations,
    validationSchema: leadsConfigurationsSchema,
    enableReinitialize: true,
    validateOnBlur: true,
    onSubmit: async (values) => {
      if (boardId && boardId.length > 0) {
        const toastId = toast.loading('Saving...')
        const { status } = await updateConfigurations({
          ...values,
          board_id: values.board_id || boardId
        })
        toast.dismiss(toastId)
        if (status === 401) {
          navigate('/signin')
          localStorage.clear()
          toast.error('Session expired.')
        } else if (status === 200) {
          setLeadConfigurations(values)
          toast.success('Successfully updated leads form')
        } else {
          toast.error('Unable to update leads form.')
        }
      }
    }
  })

  useEffect(() => {
    if (formik.values.name || formik.values.email || formik.values.phone) {
      formik.setFieldValue('form', true)
    } else {
      formik.setFieldValue('form', false)
    }
  }, [formik.values.name, formik.values.email, formik.values.phone])

  return (
    <form className='mx-auto' onSubmit={formik.handleSubmit}>
      {leadConfigurations.can_create_form && (
        <>
          <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
            <div className='w-full flex justify-between'>
              <UILabel htmlFor='formLead' className='pointer-events-none'>
                Capture lead before re-direct
              </UILabel>
              <Switch
                id='formLead'
                checked={formik.values.form}
                onChange={(checked) => {
                  formik.setFieldValue('form', checked)
                  formik.setFieldValue('name', checked)
                  formik.setFieldValue('email', checked)
                  formik.setFieldValue('phone', checked)
                }}
                name='form'
                className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-200 ease-in-out ${
                  formik.values.form ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                    formik.values.form ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </Switch>
            </div>
          </UIInputWrapper>

          {formik.values.form && (
            <>
              <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
                <UILabel htmlFor='leadTitle' className='pointer-events-none'>
                  Title
                </UILabel>
                <UIInput
                  id='leadTitle'
                  type='text'
                  name='title'
                  required
                  onChange={formik.handleChange}
                  value={formik.values.title}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.title && formik.touched.title && (
                  <span className='block text-sm text-red-600'>
                    {formik.errors.title}
                  </span>
                )}
              </UIInputWrapper>

              <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
                <div className='w-full flex justify-between'>
                  <UILabel htmlFor='nameLead' className='pointer-events-none'>
                    Name
                  </UILabel>
                  <Switch
                    id='nameLead'
                    checked={formik.values.name}
                    onChange={(checked) => {
                      formik.setFieldValue('name', checked)
                    }}
                    name='name'
                    className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-200 ease-in-out ${
                      formik.values.name ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                        formik.values.name ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </Switch>
                </div>
                {formik.values.name && (
                  <div className='w-1/2'>
                    <UIInput
                      id='name_label'
                      type='text'
                      name='name_label'
                      required
                      onChange={formik.handleChange}
                      value={formik.values.name_label}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                )}
              </UIInputWrapper>

              <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
                <div className='w-full flex justify-between'>
                  <UILabel htmlFor='emailLead' className='pointer-events-none'>
                    E-mail
                  </UILabel>
                  <Switch
                    id='emailLead'
                    checked={formik.values.email}
                    onChange={(checked) => {
                      formik.setFieldValue('email', checked)
                    }}
                    name='email'
                    className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-200 ease-in-out ${
                      formik.values.email ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                        formik.values.email ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </Switch>
                </div>
                {formik.values.email && (
                  <div className='w-1/2'>
                    <UIInput
                      id='email_label'
                      type='text'
                      name='email_label'
                      required
                      onChange={formik.handleChange}
                      value={formik.values.email_label}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                )}
              </UIInputWrapper>

              <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
                <div className='w-full flex justify-between'>
                  <UILabel htmlFor='phoneLead' className='pointer-events-none'>
                    Phone
                  </UILabel>
                  <Switch
                    id='phoneLead'
                    checked={formik.values.phone}
                    onChange={(checked) => {
                      formik.setFieldValue('phone', checked)
                    }}
                    name='phone'
                    className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-200 ease-in-out ${
                      formik.values.phone ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                        formik.values.phone ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </Switch>
                </div>
                {formik.values.phone && (
                  <div className='w-1/2'>
                    <UIInput
                      id='phone_label'
                      type='text'
                      name='phone_label'
                      required
                      onChange={formik.handleChange}
                      value={formik.values.phone_label}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                )}
              </UIInputWrapper>
            </>
          )}
        </>
      )}
      <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
        <UILabel htmlFor='leadRedirectURL' className='pointer-events-none'>
          Re-direct URL <span className='text-red-600'>*</span>
        </UILabel>
        <UIInput
          id='leadRedirectURL'
          type='text'
          name='redirect_url'
          required
          onChange={formik.handleChange}
          value={formik.values.redirect_url}
          onBlur={formik.handleBlur}
        />
        {formik.errors.redirect_url && formik.touched.redirect_url && (
          <span className='block text-sm text-red-600'>
            {formik.errors.redirect_url}
          </span>
        )}
      </UIInputWrapper>
      <UIInputWrapper className='mx-auto md:max-w-screen-lg'>
        <UIButton className='mx-auto' type='submit'>
          Save
        </UIButton>
      </UIInputWrapper>
    </form>
  )
}

export default LeadOptions
