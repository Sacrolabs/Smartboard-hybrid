import React from 'react'
import { Link } from '@/lib/router'
import { useAppSelector } from '../../hooks/useAppSelector'
import { USER_ROLES } from '../../enums/roles'

const Logo: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth)
  const admin = user?.role === USER_ROLES.super_admin
  return (
    <Link
      to={admin ? '/admin-panel/dashboard' : '/'}
      className='flex items-center gap-1'
      aria-label='Logo'
    >
      <img alt='Smart Boards' className='h-auto w-9' src='/logo.png' />
      <span className='text-lg font-bold text-primary-800'>Smart Boards</span>
    </Link>
  )
}
export default Logo
