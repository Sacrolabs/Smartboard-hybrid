import React, { LabelHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface LapelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

const UILabel: React.FC<LapelProps> = ({
  children,
  className = '',
  ...rest
}) => {
  return (
    <label
      className={cn('text-sm/6 font-medium text-primary-800 ', className)}
      {...rest}
    >
      {children}
    </label>
  )
}

export default UILabel
