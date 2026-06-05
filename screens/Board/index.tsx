import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from '@/lib/router'
import { getBoard } from '../../services/board.service'
import { ListSkeleton } from '../../components/common/ListSkeleton'
import { getConfigurations } from '../../services/configurations.service'
import { ILead } from '../../types/leads'
import LeadsCapture from './LeadsCapture'
import { EDIT_BOARD_TABS_ID } from '../../enums/tabs'

const Board: React.FC = () => {
  const { boardId } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)

  const [leadConfigurations, setLeadConfigurations] = useState<ILead>({
    form: false,
    redirect_url: '',
    has_consent: true
  })

  const fetchBoardConfigurations = async () => {
    if (boardId && boardId.length > 0) {
      const toastId = toast.loading('Fetching board details...')
      const { status, data } = await getConfigurations(boardId)
      toast.dismiss(toastId)
      const allLabelsBool: boolean = data?.email || data?.name || data?.phone

      switch (status) {
        case 200:
          if (!data?.redirect_url || data?.redirect_url?.length === 0) {
            toast.error('Please set re-direct url!')
            navigate(`/edit-board/${boardId}/${EDIT_BOARD_TABS_ID.settings}`)
          } else if (
            (!data?.form || !allLabelsBool) &&
            data?.redirect_url?.length > 0
          ) {
            window.location.replace(data?.redirect_url)
          } else if (data?.id) {
            setLeadConfigurations({ ...data, has_consent: true })
          }
          break

        default:
          navigate(`/edit-board/${boardId}/${EDIT_BOARD_TABS_ID.settings}`)
          break
      }
    }
  }

  const fetchBoard = async () => {
    setLoading(true)
    const { status, data } = await getBoard(boardId || '')

    if (status === 200 && data?.message) {
      toast.success(data?.message)
    } else if (status === 200 && data.length > 0) {
      if (data[0]?.mapped && data[0]?.active) {
        fetchBoardConfigurations()
      } else {
        navigate(`/edit-board/${boardId}/${EDIT_BOARD_TABS_ID.settings}`)
      }
    } else {
      toast.error('No board found')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchBoard()
  }, [])

  if (loading) {
    return <ListSkeleton />
  }

  return (
    <section className='relative min-h-[calc(100vh-200px)] bg-white px-4 my-12 container mx-auto'>
      {leadConfigurations.form && <LeadsCapture {...leadConfigurations} />}
    </section>
  )
}

export default Board
