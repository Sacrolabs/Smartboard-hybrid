import React from 'react'
import { ILead } from './leads'

export interface IEditBoardProps {
  leadConfigurations: ILead
  setLeadConfigurations: React.Dispatch<React.SetStateAction<ILead>>
}
