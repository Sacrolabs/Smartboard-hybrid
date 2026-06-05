import React from 'react'
import { Link, LinkProps } from '@/lib/router'
import { cn } from '../../utils/cn'

interface UILinkProps extends LinkProps {}

const UILink: React.FC<UILinkProps> = ({
  children,
  className,
  ...rest
}: UILinkProps) => {
  return (
    <Link
      className={cn(
        'inline-flex items-center gap-2 rounded-md py-2 px-4 text-sm/6 font-semibold shadow-inner shadow-primary-800/10 focus:outline-none bg-primary-800 text-white data-[open]:bg-white data-[focus]:outline-1 data-[focus]:outline-primary-800',
        className
      )}
      {...rest}
    >
      {children}
    </Link>
  )
}

export default UILink
