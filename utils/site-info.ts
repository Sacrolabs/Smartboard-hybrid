export const fullDomain =
  typeof window !== 'undefined'
    ? `${window.location.protocol}//${window.location.host}`
    : ''
