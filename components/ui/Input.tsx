import React, { InputHTMLAttributes } from 'react'
import { Input } from '@headlessui/react'
import { cn } from '../../utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const UIInput: React.FC<InputProps> = ({ className = '', ...rest }) => {
  return (
    <Input
      className={cn(
        'mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-1.5 px-3 text-sm/6 text-primary-800',
        'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
        className
      )}
      {...rest}
    />
  )
}

export default UIInput
