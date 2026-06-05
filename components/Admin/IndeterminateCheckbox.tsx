import React, { HTMLProps } from 'react'
import { cn } from '../../utils/cn'

const IndeterminateCheckbox = ({
  indeterminate,
  className = '',
  ...rest
}: { indeterminate?: boolean } & HTMLProps<HTMLInputElement>) => {
  const ref = React.useRef<HTMLInputElement>(null!)

  React.useEffect(() => {
    if (typeof indeterminate === 'boolean') {
      ref.current.indeterminate = !rest.checked && indeterminate
    }
  }, [ref, indeterminate])

  return (
    <input
      type='checkbox'
      ref={ref}
      className={cn('cursor-pointer indeterminate p-2.5 mx-2', className)}
      {...rest}
    />
  )
}

export default IndeterminateCheckbox
