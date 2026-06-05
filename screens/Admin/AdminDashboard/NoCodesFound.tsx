import React from 'react'
import { Link } from '@/lib/router'

const NoCodesFound: React.FC = () => {
  return (
    <div className='mt-4 text-center text-xl font-medium text-gray-400'>
      <p>Currently there are no QR codes.</p>
      <p className='text-lg text-gray-700'>
        Start with creating{' '}
        <Link
          to='/admin-panel/create-qr-codes'
          className='underline text-secondary-700'
        >
          new QR codes
        </Link>
        .
      </p>
    </div>
  )
}

export default NoCodesFound
