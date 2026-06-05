import React from 'react'
import UILink from '../../../components/ui/Link'

const AdminDashboardHeader: React.FC = () => {
  return (
    <div className='w-full flex flex-col md:flex-row justify-between items-center'>
      <div />
      <h3 className='text-2xl font-bold text-center md:ml-32'>All QR Codes</h3>
      <div>
        <UILink className='px-4' to='/admin-panel/create-qr-codes'>
          Create QR Code
        </UILink>
      </div>
    </div>
  )
}

export default AdminDashboardHeader
