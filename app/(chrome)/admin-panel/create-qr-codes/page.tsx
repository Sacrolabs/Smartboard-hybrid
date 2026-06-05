'use client'

import ProtectedRoute from '@/components/auth/ProtectedRoute'
import AdminRoute from '@/components/auth/AdminRoute'
import CreateQrCodes from '@/screens/Admin/CreateQRCodes'

export default function Page() {
  return (
    <ProtectedRoute>
      <AdminRoute>
        <CreateQrCodes />
      </AdminRoute>
    </ProtectedRoute>
  )
}
