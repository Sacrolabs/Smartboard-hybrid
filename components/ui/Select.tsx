import React from 'react'
import { cn } from '../../utils/cn'

interface UISelectProps {
  id: string
  name: string
  value?: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  onBlur: (e: React.FocusEvent<HTMLSelectElement>) => void
  children: React.ReactNode
  className?: string
}

const UISelect: React.FC<UISelectProps> = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  children,
  className = ''
}) => {
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={cn(
        'mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-1.5 px-3 text-sm/6 text-primary-800',
        'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
        className
      )}
    >
      {children}
    </select>
  )
}

export default UISelect
