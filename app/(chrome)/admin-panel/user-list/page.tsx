'use client'

import ProtectedRoute from '@/components/auth/ProtectedRoute'
import AdminRoute from '@/components/auth/AdminRoute'
import UserList from '@/screens/Admin/UserList'

export default function Page() {
  return (
    <ProtectedRoute>
      <AdminRoute>
        <UserList />
      </AdminRoute>
    </ProtectedRoute>
  )
}
