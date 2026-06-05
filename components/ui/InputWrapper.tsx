import React, { HTMLAttributes } from 'react'
import { Field } from '@headlessui/react'
import { cn } from '../../utils/cn'

interface InputWrapperProps extends HTMLAttributes<HTMLDivElement> {}

const UIInputWrapper: React.FC<InputWrapperProps> = ({
  children,
  className = '',
  ...rest
}) => {
  return (
    <div className={cn('w-full max-w-md px-4 my-3 ', className)} {...rest}>
      <Field>{children}</Field>
    </div>
  )
}

export default UIInputWrapper
