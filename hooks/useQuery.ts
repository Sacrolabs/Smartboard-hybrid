import { useLocation } from '@/lib/router'

export const useQuery = () => {
  return new URLSearchParams(useLocation().search)
}
