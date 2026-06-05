import { useEffect, useState } from 'react'
import { useNavigate } from '@/lib/router'
import toast from 'react-hot-toast'
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/16/solid'
import { IFilledLeadData } from '../../../types/leads'
import { IEditBoardProps } from '../../../types/edit'
import { getLeadData } from '../../../services/leads.service'
import UIButton from '../../../components/ui/Button'

const LeadDataList: React.FC<IEditBoardProps> = ({ leadConfigurations }) => {
  const form_id = leadConfigurations.id || ''
  const [leadData, setLeadData] = useState<IFilledLeadData[]>([])
  const navigate = useNavigate()
  const fetchLeadData = async () => {
    try {
      const { status, data } = await getLeadData(form_id)
      if (status === 401) {
        navigate('/signin')
        localStorage.clear()
        toast.error('Session expired.')
      } else if (status === 200) {
        setLeadData(data)
      }
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    fetchLeadData()
  }, [])

  const formatDateAndTime = (dateString: string) => {
    const dateObj = new Date(dateString)

    const day = String(dateObj.getDate()).padStart(2, '0')
    const monthShort = dateObj.toLocaleString('en-US', { month: 'short' }) // e.g., "Jan"
    const year = dateObj.getFullYear()

    const datePart = `${day}-${monthShort}-${year}`

    const timePart = dateObj.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })

    return { datePart, timePart }
  }

  const handleExportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Consent', 'Date', 'Time']

    const rows = leadData.map((lead) => {
      const { datePart, timePart } = formatDateAndTime(lead.created_at)
      return [
        lead.name || '--',
        lead.email || '--',
        lead.phone || '--',
        lead.has_consent ? 'Yes' : 'No',
        datePart,
        timePart
      ]
    })

    let csvContent = `${headers.join(',')}\n`
    rows.forEach((row) => {
      csvContent += `${row.join(',')}\n`
    })

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'lead_data.csv')
    document.body.appendChild(link)
    link.click()

    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section className='relative min-h-[calc(100vh-200px)] mx-auto'>
      <div className='w-full text-right'>
        <UIButton
          className='bg-primary-300 text-primary-800'
          onClick={handleExportToCSV}
        >
          Export to CSV
        </UIButton>
      </div>

      <div className='mt-6 w-full min-h-[80vh]'>
        {leadData.length > 0 ? (
          <div className='overflow-x-auto'>
            <table className='w-full table-auto border border-gray-300 text-left'>
              <thead className='bg-gray-200'>
                <tr>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Name
                  </th>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Email
                  </th>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Phone
                  </th>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Consent
                  </th>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Date
                  </th>
                  <th className='px-4 py-2 font-semibold text-gray-700'>
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {leadData.map((lead) => {
                  const { datePart, timePart } = formatDateAndTime(
                    lead.created_at
                  )
                  return (
                    <tr
                      key={lead.id}
                      className='border-b border-gray-300 hover:bg-gray-50'
                    >
                      <td className='px-4 py-2'>{lead.name || '--'}</td>
                      <td className='px-4 py-2'>{lead.email || '--'}</td>
                      <td className='px-4 py-2'>{lead.phone || '--'}</td>
                      <td className='px-4 py-2'>
                        {lead.has_consent ? (
                          <CheckCircleIcon className='w-6 text-green-500' />
                        ) : (
                          <XCircleIcon className='w-6 text-red-500' />
                        )}
                      </td>
                      <td className='px-4 py-2'>{datePart}</td>
                      <td className='px-4 py-2'>{timePart}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className='flex justify-center items-center h-screen'>
            <div className='text-gray-500 text-xl text-center'>
              It looks like there are no leads for this board yet.
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default LeadDataList
