'use client'

import React from 'react'
import NextLink from 'next/link'
import {
  useRouter,
  usePathname,
  useSearchParams,
  useParams as useNextParams
} from 'next/navigation'

// Compatibility shim that re-exports next/navigation primitives under the
// react-router-dom API, so ported screens keep working unchanged.

export interface LinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
  replace?: boolean
  // react-router allowed navigation state; next/navigation has no equivalent.
  state?: unknown
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ to, replace, state: _state, children, ...rest }, ref) => {
    return (
      <NextLink href={to} replace={replace} ref={ref} {...rest}>
        {children}
      </NextLink>
    )
  }
)
Link.displayName = 'Link'

export type NavigateOptions = { replace?: boolean }

export function useNavigate() {
  const router = useRouter()
  return React.useCallback(
    (to: string | number, options?: NavigateOptions) => {
      if (typeof to === 'number') {
        if (to < 0) router.back()
        else router.forward()
        return
      }
      if (options?.replace) router.replace(to)
      else router.push(to)
    },
    [router]
  )
}

export function useLocation() {
  const pathname = usePathname() ?? '/'
  const searchParams = useSearchParams()
  const query = searchParams?.toString() ?? ''
  return {
    pathname,
    search: query ? `?${query}` : '',
    hash: '',
    // react-router exposed navigation state here; next/navigation has none.
    // Typed loose so ported screens that read `location.state?.x` still compile.
    state: undefined as unknown as Record<string, any>
  }
}

export function useParams<
  T extends Record<string, string | undefined> = Record<string, string>
>(): T {
  return (useNextParams() ?? {}) as T
}

export { useSearchParams }

// Declarative redirect used by the route wrappers.
export const Navigate: React.FC<{ to: string; replace?: boolean; state?: unknown }> = ({
  to,
  replace
}) => {
  const router = useRouter()
  React.useEffect(() => {
    if (replace) router.replace(to)
    else router.push(to)
  }, [to, replace, router])
  return null
}

// Pages render their own children in the App Router; Outlet is a passthrough.
export const Outlet: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <>{children}</>
}
