'use client'

import React, { useEffect } from 'react'
import toast from 'react-hot-toast'
import { Navigate, useLocation, useNavigate } from '@/lib/router'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { useAppSelector } from '../../hooks/useAppSelector'
import { fetchUserDetails } from '../../middlewares/fetchUser'
import axiosClient from '../../api/client'
import { USER_ROLES } from '../../enums/roles'

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('token') : null
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.auth)
  const currentPath = location.pathname

  const getUser = async () => {
    if (token && token.length > 0 && !user) {
      const { status, data } = await dispatch(fetchUserDetails(token)).unwrap()
      if (status === 401 && data?.message) {
        toast.error('Session expired')
        navigate('/signin', { replace: true })
      } else if (status !== 200 && !data[0]?.id) {
        navigate('/signin', { replace: true })
        toast.error('Something went wrong')
      } else if (
        status === 200 &&
        data[0]?.role === USER_ROLES.super_admin &&
        !currentPath.includes('/admin-panel')
      ) {
        navigate('/admin-panel/dashboard', { replace: true })
      }
    }
  }

  useEffect(() => {
    getUser()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  if (token && token.length > 0) {
    axiosClient.defaults.headers.common.Authorization = `Bearer ${token}`
    return <>{children}</>
  }
  return <Navigate to='/signin' replace />
}

export default ProtectedRoute
