import React, { Fragment, useEffect, useState } from 'react'
import { useNavigate } from '@/lib/router'
import toast from 'react-hot-toast'
import { CardsSkeleton } from '../../components/common/CardsSkeleton'
import { IBoard } from '../../types/boards'
import { getQrCodesBoardsData } from '../../services/common.service'
import { EDIT_BOARD_TABS_ID } from '../../enums/tabs'
import UILink from '../../components/ui/Link'
const googleImg = '/assets/google.svg'
const instagramImg = '/assets/instagram.svg'
const trustpilotImg = '/assets/trustpilot.svg'
const wwwImg = '/assets/www.webp'

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [boards, setBoards] = useState<IBoard[]>([])

  const fetchBoards = async () => {
    setLoading(true)
    const { status, data } = await getQrCodesBoardsData()
    if (status === 401) {
      navigate('/signin')
      localStorage.clear()
      toast.error('Session expired.')
    } else if (status === 200 && data?.message) {
      toast.success(data?.message)
    } else if (status === 200 && data.length > 0) {
      setBoards(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchBoards()
  }, [])

  if (loading) {
    return <CardsSkeleton />
  }

  const getImageSrc = (redirect_url: string) => {
    if (redirect_url.includes('google')) {
      return googleImg
    }
    if (redirect_url.includes('instagram')) {
      return instagramImg
    }
    if (redirect_url.includes('trustpilot')) {
      return trustpilotImg
    }
    return wwwImg
  }

  return (
    <section className='relative min-h-[calc(100vh-200px)] bg-white px-4 md:my-12 container mx-auto'>
      <h3 className='text-2xl font-bold text-center'>Your Boards</h3>
      {boards.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
          {boards.map((board) => {
            return (
              <Fragment key={board.id}>
                <div className='text-center w-full max-w-[calc(100vw-4rem)] mx-auto sm:w-80 md:w-72 lg:w-80 xl:w-96 mt-2 bg-white shadow-board rounded-lg text-gray-900 p-5'>
                  <div className='rounded-t-lg w-full mx-auto h-48 flex items-center justify-center p-2 sm:p-10 bg-secondary-100'>
                    <img
                      className='w-24 sm:w-32 mx-auto'
                      src={getImageSrc(
                        board.form_configurations[0].redirect_url || ''
                      )}
                      alt={board.form_configurations[0].redirect_url || ''}
                    />
                  </div>
                  <div className='p-3'>
                    <p className='mb-2 text-sm sm:text-base tracking-tight text-primary-700 text-wrap break-words'>
                      {board.link}
                    </p>
                    <div className='flex flex-wrap gap-2 items-center justify-center'>
                      <UILink
                        to={`/edit-board/${board.id}/${EDIT_BOARD_TABS_ID.settings}`}
                        className='bg-secondary-500 hover:bg-secondary-800 px-4 py-2 text-xs sm:text-sm'
                      >
                        Configure
                      </UILink>
                      <UILink
                        to={`/edit-board/${board.id}/${EDIT_BOARD_TABS_ID.lead_data}`}
                        className='bg-secondary-500 hover:bg-secondary-800 px-4 py-2 text-xs sm:text-sm'
                      >
                        Lead Data
                      </UILink>
                    </div>
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>
      ) : (
        <div className='mt-4 text-center text-base sm:text-xl font-medium text-gray-400'>
          <p>Currently you have no boards.</p>
        </div>
      )}
    </section>
  )
}

export default Dashboard
