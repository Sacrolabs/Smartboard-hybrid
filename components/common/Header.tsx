'use client'

import React, { useState } from 'react'
import { useLocation, useNavigate } from '@/lib/router'
import toast from 'react-hot-toast'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import UILink from '../ui/Link'
import UserDropDown from './UserDropDown'
import { useAppSelector } from '../../hooks/useAppSelector'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { deleteUserState } from '../../slices/auth'
import { USER_ROLES } from '../../enums/roles'
import { useQuery } from '../../hooks/useQuery'

const Header: React.FC = () => {
  const query = useQuery()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || query.get('redirectTo')

  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false)

  const { isLoading, user, error } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const signOut = () => {
    localStorage.clear()
    dispatch(deleteUserState())
    setMobileNavOpen(false)
    toast.success('Successfully signed out.')
    if (user?.role === USER_ROLES.super_admin) {
      navigate('/admin-panel/signin')
    } else {
      navigate('/signin')
    }
  }
  return (
    <header className='relative top-0 w-full bg-primary-50 shadow transition duration-300 ease-in-out py-2'>
      <div className='px-3 sm:px-2 container mx-auto'>
        <div className='flex h-10 items-center justify-between md:h-12'>
          {/* Site branding */}
          <div className='mr-2 md:mr-4 shrink-0'>
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav className='hidden md:flex md:grow'>
            <ul className='text-md flex grow flex-wrap items-center gap-4'>
              <li className='ml-2'>
                <a
                  href='https://blazecode.io/contact-us'
                  className='text-primary-600 transition duration-150 ease-in-out hover:text-primary-900'
                >
                  Contact
                </a>
              </li>
            </ul>
            {/* Desktop sign in links */}
            {user && user?.id?.length > 0 && (
              <ul className='flex grow flex-wrap items-center justify-end gap-2'>
                <li>
                  <UserDropDown signOut={signOut} />
                </li>
              </ul>
            )}
            {!isLoading && !user && !error ? (
              <ul className='flex grow items-center justify-end gap-2'>
                <li>
                  <UILink
                    to='/signin'
                    className='bg-transparent text-primary-900'
                  >
                    Sign in
                  </UILink>
                </li>
                <li>
                  <UILink
                    to={
                      redirectTo
                        ? `/signup?redirectTo=${redirectTo}`
                        : '/signup'
                    }
                  >
                    Sign up
                  </UILink>
                </li>
              </ul>
            ) : null}
          </nav>

          <MobileMenu
            signOut={signOut}
            mobileNavOpen={mobileNavOpen}
            setMobileNavOpen={setMobileNavOpen}
          />
        </div>
      </div>
    </header>
  )
}

export default Header