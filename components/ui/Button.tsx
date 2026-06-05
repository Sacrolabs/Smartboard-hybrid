import React, { ButtonHTMLAttributes } from 'react'
import { Button } from '@headlessui/react'
import { cn } from '../../utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

const UIButton: React.FC<ButtonProps> = ({
  children,
  type,
  className,
  ...rest
}: ButtonProps) => {
  return (
    <Button
      type={type === undefined ? 'button' : type}
      className={cn(
        'inline-flex items-center gap-2 rounded-md py-2 px-4 text-sm/6 font-semibold shadow-inner shadow-primary-800/10 focus:outline-none bg-primary-800 text-white data-[open]:bg-white data-[focus]:outline-1 data-[focus]:outline-primary-800',
        className
      )}
      {...rest}
    >
      {children}
    </Button>
  )
}

export default UIButton
