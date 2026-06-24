'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'

// Mirrors the original App.tsx behavior: scroll to the top on every route
// change so a new page never loads partway down.
const ScrollToTop = () => {
  const pathname = usePathname()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default ScrollToTop
