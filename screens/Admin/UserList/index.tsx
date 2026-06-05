import React, { useEffect, useState } from 'react'
import { useNavigate } from '@/lib/router'
import toast from 'react-hot-toast'
import { ListSkeleton } from '../../../components/common/ListSkeleton'
import { IUserList } from '../../../types/user-list'
import { getUserList } from '../../../services/user-list.service'
import { UsersTable } from './UsersTable'

const UserList: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [userList, setUserList] = useState<IUserList[]>([])

  const fetchUserList = async () => {
    setLoading(true)
    const { status, data } = await getUserList()
    if (status === 401) {
      navigate('/signin')
      localStorage.clear()
      toast.error('Session expired.')
    } else if (status === 200 && data?.message) {
      toast.success(data?.message)
    } else if (status === 200 && data.length > 0) {
      setUserList(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchUserList()
  }, [])

  if (loading) {
    return <ListSkeleton />
  }

  return (
    <section className='relative min-h-[calc(100vh-200px)] bg-white px-8 md:my-12 mx-auto'>
      <h3 className='text-2xl font-bold text-center mb-4'>User List</h3>
      <UsersTable data={userList} />
    </section>
  )
}

export default UserList
