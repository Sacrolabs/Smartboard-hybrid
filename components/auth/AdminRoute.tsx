'use client'

import React from 'react'

// Mirrors the original AdminRoutes wrapper, which was a passthrough.
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>
}

export default AdminRoute
