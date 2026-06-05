import { useEffect, useState } from 'react'
import { useLocation } from '@/lib/router'

export const useCurrentPath = () => {
  const location = useLocation()
  const [currentPath, setCurrentPath] = useState('')
  useEffect(() => {
    setCurrentPath(location.pathname)
  }, [location])
  return currentPath
}
