import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from '@/lib/router'
import {
  Cell,
  ColumnDef,
  ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  useReactTable
} from '@tanstack/react-table'
import toast from 'react-hot-toast'
import { ListSkeleton } from '../../../components/common/ListSkeleton'
import { getQrCodesBoardsDataAdmin } from '../../../services/common.service'
import { updateFields } from '../../../services/qr-codes.service'
import { IQRCodesData } from '../../../types/qr-codes'
import AdminDashboardHeader from './AdminDashboardHeader'
import QRCodesTable from './QRCodesTable'
import TablePagination from './TablePagination'
import QRModal from './QRModal'
import NoCodesFound from './NoCodesFound'
import { useDebounce } from '../../../hooks/useDebounce'

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  // Server-side filter state (for ID column)
  const [idFilter, setIdFilter] = useState('')
  const debouncedIdFilter = useDebounce(idFilter, 500)

  // Client-side filters for other columns.
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [isOpenQR, setIsOpenQR] = useState(false)
  const [qrCodeBoardURL, setQrCodeBoardURL] = useState('')
  const [qrCodeId, setQrCodeId] = useState('')
  const [qrCodeSrNo, setQrCodeSrNo] = useState<string | number>('')

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [controlledPageCount, setControlledPageCount] = useState(0)

  const [qrCodeData, setQrCodeData] = useState<IQRCodesData[]>([])

  const openQR = (row: IQRCodesData) => {
    setQrCodeId(row.id)
    setQrCodeSrNo(row.sr_num)
    setQrCodeBoardURL(row.link)
    setIsOpenQR(true)
  }
  const closeQR = () => setIsOpenQR(false)

  const columns = useMemo<ColumnDef<IQRCodesData, any>[]>(
    () => [
      {
        accessorKey: 'sr_num',
        header: 'Sr. No.',
        meta: 'text'
      },
      {
        accessorKey: 'id',
        header: 'ID',
        meta: 'text'
      },
      {
        accessorKey: 'link',
        header: () => 'QR Code Link',
        meta: 'text'
      },
      {
        accessorKey: 'active',
        header: () => 'Active Status',
        meta: 'active'
      },
      {
        accessorKey: 'activation_code',
        header: () => 'Active Code',
        meta: 'text'
      },
      {
        accessorKey: 'mapped',
        header: () => 'Mapped',
        meta: 'mapped'
      },
      {
        accessorKey: 'user_id',
        header: () => 'Mapped User',
        meta: 'text'
      },
      {
        accessorKey: 'shipped',
        header: () => 'Shipped',
        meta: 'shipped'
      },
      {
        accessorKey: 'order_id',
        header: () => 'Order Id',
        meta: 'text'
      },
      {
        accessorKey: 'can_create_form',
        header: () => 'Toggle Form',
        meta: 'can_create_form'
      },
      {
        accessorKey: 'redirect_url',
        header: () => 'Redirect URL',
        meta: 'redirect_url'
      },
      {
        id: 'download_all',
        header: () => 'Download',
        meta: 'none'
      },
      {
        id: 'view_qr',
        header: () => 'View QR',
        meta: 'none'
      }
    ],
    []
  )

  const table = useReactTable({
    data: qrCodeData,
    columns,
    filterFns: {},
    state: {
      columnFilters,
      pagination
    },
    manualPagination: true,
    pageCount: controlledPageCount,
    autoResetPageIndex: false,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(), // client-side filtering
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  const handleEdit = (cell: Cell<IQRCodesData, unknown>, value: string) => {
    setQrCodeData((old) =>
      old.map((row, index) => {
        if (index === cell.row.index) {
          return {
            ...old[cell.row.index]!,
            [cell.column.id]: value
          }
        }
        return row
      })
    )
  }

  const handleUpdate = async (
    cell: Cell<IQRCodesData, unknown>,
    value: boolean | string
  ) => {
    const board_id = cell.row.original.id
    const toastId = toast.loading('Updating...')
    const { status, data } = await updateFields({
      board_id,
      shipped: cell.column.id === 'shipped' ? Boolean(value) : undefined,
      order_id: cell.column.id === 'order_id' ? String(value) : undefined,
      can_create_form:
        cell.column.id === 'can_create_form' ? Boolean(value) : undefined,
      redirect_url:
        cell.column.id === 'redirect_url' ? String(value) : undefined
    })

    toast.dismiss(toastId)
    if (status === 401) {
      navigate('/admin-panel/signin')
      localStorage.clear()
      toast.error('Session expired.')
    } else if (status === 200 && data?.message) {
      toast.success(data?.message)
    } else if (status === 200 && data?.length > 0) {
      toast.success('Updated')
      setQrCodeData((old) =>
        old.map((row, index) => {
          if (index === cell.row.index) {
            return {
              ...old[cell.row.index]!,
              [cell.column.id]: value
            }
          }
          return row
        })
      )
    } else {
      toast.error('Something went wrong')
    }
  }

  const handleKeyDown = (
    cell: Cell<IQRCodesData, unknown>,
    key: string,
    columnId: 'order_id' | 'redirect_url'
  ) => {
    const val = cell.row.original[columnId]
    if (key === 'Enter' && val) {
      handleUpdate(cell, val)
    }
  }

  const fetchQrCodesInitially = async ({
    pageIndex,
    pageSize,
    id
  }: {
    pageIndex: number
    pageSize: number
    id?: string
  }) => {
    setLoading(true)
    const toastId = toast.loading('Fetching QR codes data...')
    try {
      const { status, data: resObj } = await getQrCodesBoardsDataAdmin({
        offset: pageIndex * pageSize,
        limit: pageSize,
        like: id
      })
      toast.dismiss(toastId)

      if (status === 401) {
        navigate('/admin-panel/signin')
        localStorage.clear()
        toast.error('Session expired.')
        return
      }
      if (status === 200 && resObj.total_count > 0) {
        setControlledPageCount(Math.ceil(resObj.total_count / pageSize))
        setQrCodeData(
          resObj.data.map((item: IQRCodesData) => ({
            redirect_url: item.form_configurations[0].redirect_url,
            ...item
          }))
        )
      } else if (status === 200 && resObj?.message) {
        toast.success(resObj.message)
      } else {
        toast.error('No QR codes found')
      }
    } catch (error) {
      console.error(error)
      toast.error('Error fetching QR codes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQrCodesInitially({
      pageIndex: pagination.pageIndex,
      pageSize: pagination.pageSize,
      id: debouncedIdFilter || undefined
    })
  }, [pagination, debouncedIdFilter])

  if (loading) {
    return <ListSkeleton />
  }

  return (
    <section className='relative min-h-[calc(100vh-200px)] bg-white px-8 md:my-12 mx-auto'>
      <AdminDashboardHeader />

      {qrCodeData.length > 0 ? (
        <>
          <QRCodesTable
            table={table}
            handleEdit={handleEdit}
            handleUpdate={handleUpdate}
            handleKeyDown={handleKeyDown}
            openQR={openQR}
            debouncedIdFilter={debouncedIdFilter}
            setIdFilter={setIdFilter}
          />
          <TablePagination table={table} />

          <QRModal
            isOpen={isOpenQR}
            closeModal={closeQR}
            qrCodeId={qrCodeId}
            qrCodeSrNo={qrCodeSrNo}
            qrCodeBoardURL={qrCodeBoardURL}
          />
        </>
      ) : (
        <NoCodesFound />
      )}
    </section>
  )
}

export default AdminDashboard
