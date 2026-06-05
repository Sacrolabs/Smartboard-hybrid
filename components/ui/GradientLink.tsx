import React from 'react'
import { Link, LinkProps } from '@/lib/router'
import { cn } from '../../utils/cn'

interface UILinkProps extends LinkProps {}

const GradientLink: React.FC<UILinkProps> = ({
  children,
  type,
  className,
  ...rest
}: UILinkProps) => {
  return (
    <Link
      className={cn(
        'block align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg text-white shadow-md shadow-primary-900/10 hover:shadow-lg hover:shadow-primary-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none bg-gradient-to-br from-primary-400  via-primary-600 to-primary-800',
        className
      )}
      {...rest}
    >
      {children}
    </Link>
  )
}

export default GradientLink
