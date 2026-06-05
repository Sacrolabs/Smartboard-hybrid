import { EDIT_BOARD_TABS_ID } from '../enums/tabs'

export const getActiveTabId = (currentTabIndex: number) => {
  switch (currentTabIndex) {
    case 0:
      return `${EDIT_BOARD_TABS_ID.settings}`
    case 1:
      return `${EDIT_BOARD_TABS_ID.lead_data}`
    default:
      return `${EDIT_BOARD_TABS_ID.settings}`
  }
}
