export interface IFormLeadCapture {
  form_id: string
  name?: string
  email?: string
  phone?: string
  has_consent: boolean
}

export type OmitFormValues = Omit<IFormLeadCapture, 'form_id'>
