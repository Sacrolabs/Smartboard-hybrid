import React from 'react'
import { Link } from '@/lib/router'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition
} from '@headlessui/react'
import {
  ChevronDownIcon,
  ComputerDesktopIcon,
  ArrowRightCircleIcon,
  UsersIcon
} from '@heroicons/react/16/solid'
import { useAppSelector } from '../../hooks/useAppSelector'
import { USER_ROLES } from '../../enums/roles'

interface UserDropDownProps {
  signOut: () => void
}

const UserDropDown: React.FC<UserDropDownProps> = ({ signOut }) => {
  const { user } = useAppSelector((state) => state.auth)
  const name = user?.name || ''
  const admin = user?.role === USER_ROLES.super_admin
  return (
    <Menu>
      <MenuButton className='inline-flex items-center gap-2 rounded-md bg-white-800 py-1.5 px-3 text-sm/6 font-semibold text-primary shadow-inner shadow-primary/10 focus:outline-none data-[hover]:bg-primary-100 data-[open]:bg-primary-2 00 data-[focus]:outline-1 data-[focus]:outline-primary'>
        {name || 'N/A'}
        <ChevronDownIcon className='size-4 fill-primary/60' />
      </MenuButton>
      <Transition
        enter='transition ease-out duration-75'
        enterFrom='opacity-0 scale-95'
        enterTo='opacity-100 scale-100'
        leave='transition ease-in duration-100'
        leaveFrom='opacity-100 scale-100'
        leaveTo='opacity-0 scale-95'
      >
        <MenuItems
          anchor='bottom end'
          className='w-36 bg-white z-50 origin-top-right rounded-xl border border-primary/5 bg-primary/5 p-1 text-sm/6 text-primary [--anchor-gap:var(--spacing-1)] focus:outline-none'
        >
          <MenuItem>
            <Link
              to={admin ? '/admin-panel/dashboard' : '/'}
              className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-primary/10 hover:bg-primary-100'
            >
              <ComputerDesktopIcon className='size-4 fill-primary/30' />
              Dashboard
            </Link>
          </MenuItem>
          {admin && (
            <MenuItem>
              <Link
                to={admin ? '/admin-panel/user-list' : '/'}
                className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-primary/10 hover:bg-primary-100'
              >
                <UsersIcon className='size-4 fill-primary/30' />
                User List
              </Link>
            </MenuItem>
          )}
          {/* <MenuItem>
            <Link
              to='/profile'
              className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-primary/10 hover:bg-primary-100'
            >
              <UserIcon className='size-4 fill-primary/30' />
              Profile
            </Link>
          </MenuItem> */}
          <MenuItem>
            <button
              onClick={signOut}
              className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-primary/10 hover:bg-primary-100'
            >
              <ArrowRightCircleIcon className='size-4 fill-primary/30' />
              Sign out
            </button>
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  )
}

export default UserDropDown
