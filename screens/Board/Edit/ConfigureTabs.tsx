import { EDIT_BOARD_TABS_ID } from '../../../enums/tabs'
import { IEditBoardProps } from '../../../types/edit'
import LeadDataList from './LeadDataList'
import LeadOptions from './LeadsOptions'

export const ConfigureTabs = [
  {
    tabId: EDIT_BOARD_TABS_ID.settings,
    name: 'Settings',
    component: ({
      leadConfigurations,
      setLeadConfigurations
    }: IEditBoardProps) => (
      <LeadOptions
        leadConfigurations={leadConfigurations}
        setLeadConfigurations={setLeadConfigurations}
      />
    )
  },
  {
    tabId: EDIT_BOARD_TABS_ID.lead_data,
    name: 'Lead Data',
    component: ({
      leadConfigurations,
      setLeadConfigurations
    }: IEditBoardProps) => (
      <LeadDataList
        leadConfigurations={leadConfigurations}
        setLeadConfigurations={setLeadConfigurations}
      />
    )
  }
]
