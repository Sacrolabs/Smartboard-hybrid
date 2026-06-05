'use client'

import ProtectedRoute from '@/components/auth/ProtectedRoute'
import EditBoard from '@/screens/Board/Edit/EditBoard'

export default function Page() {
  return (
    <ProtectedRoute>
      <EditBoard />
    </ProtectedRoute>
  )
}
