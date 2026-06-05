import React, { useRef, useEffect } from 'react'
import { Transition } from '@headlessui/react'
import UILink from '../ui/Link'
import UserDropDown from './UserDropDown'
import { useAppSelector } from '../../hooks/useAppSelector'

interface IMenu {
  signOut: () => void
  redirectTo?: string
  mobileNavOpen: boolean
  setMobileNavOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const MobileMenu: React.FC<IMenu> = ({
  signOut,
  redirectTo,
  mobileNavOpen,
  setMobileNavOpen
}) => {
  const { isLoading, user, error } = useAppSelector((state) => state.auth)

  const trigger = useRef<HTMLButtonElement>(null)
  const mobileNav = useRef<HTMLDivElement>(null)

  // close the mobile menu if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }: { keyCode: number }): void => {
      if (!mobileNavOpen || keyCode !== 27) return
      setMobileNavOpen(false)
    }
    document.addEventListener('keydown', keyHandler)
    return () => document.removeEventListener('keydown', keyHandler)
  })

  return (
    <div className='flex md:hidden'>
      {/* Hamburger button */}
      <button
        ref={trigger}
        className={`hamburger ${mobileNavOpen ? 'active' : ''}`}
        onClick={() => setMobileNavOpen(!mobileNavOpen)}
      >
        <svg width='40' height='40' viewBox='0 0 100 100'>
          <rect x='10' y='25' width='80' height='6' fill='#000' />
          <rect x='10' y='47' width='80' height='6' fill='#000' />
          <rect x='10' y='69' width='80' height='6' fill='#000' />
        </svg>
      </button>

      {/* Mobile navigation */}
      <div ref={mobileNav}>
        <Transition
          show={mobileNavOpen}
          as='nav'
          id='mobile-nav'
          className='absolute left-0 top-full z-20 h-screen w-full overflow-scroll bg-white pb-16'
          enter='transition ease-out duration-200 transform'
          enterFrom='opacity-0 -translate-y-2'
          enterTo='opacity-100 translate-y-0'
          leave='transition ease-out duration-200'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <ul className='flex flex-col items-center gap-4 py-8'>
            <li>
              <a
                href='https://blazecode.io/contact-us'
                onClick={() => setMobileNavOpen(false)}
                className='text-primary-600 transition duration-150 ease-in-out hover:text-primary-900'
              >
                Contact
              </a>
            </li>
            {user && user?.id?.length > 0 && (
              <li>
                <UserDropDown signOut={signOut} />
              </li>
            )}
            {!isLoading && !user && !error ? (
              <>
                <li>
                  <UILink
                    to='/signin'
                    className='mb-1 bg-transparent text-primary-900'
                    onClick={() => setMobileNavOpen(false)}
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
                    onClick={() => setMobileNavOpen(false)}
                  >
                    Sign up
                  </UILink>
                </li>
              </>
            ) : null}
          </ul>
        </Transition>
      </div>
    </div>
  )
}

export default MobileMenu
