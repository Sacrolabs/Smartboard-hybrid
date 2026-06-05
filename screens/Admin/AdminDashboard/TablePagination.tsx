import React from 'react'
import { useReactTable } from '@tanstack/react-table'
import UIButton from '../../../components/ui/Button'
import { IQRCodesData } from '../../../types/qr-codes'
import UIInput from '../../../components/ui/Input'

interface TablePaginationProps {
  table: ReturnType<typeof useReactTable<IQRCodesData>>
}

const TablePagination: React.FC<TablePaginationProps> = ({ table }) => {
  return (
    <div className='relative flex flex-col flex-wrap items-end'>
      <div className='flex flex-wrap items-center gap-2 my-3'>
        <UIButton
          className='bg-primary-100 text-primary-800'
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          {'<<'}
        </UIButton>
        <UIButton
          className='bg-primary-100 text-primary-800'
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          {'<'}
        </UIButton>
        <UIButton
          className='bg-primary-100 text-primary-800'
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          {'>'}
        </UIButton>
        <UIButton
          className='bg-primary-100 text-primary-800'
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          {'>>'}
        </UIButton>
      </div>
      <div className='flex flex-wrap items-center gap-2 my-3'>
        <span className='flex items-center gap-1'>
          <div>Page</div>
          <strong>
            {table.getState().pagination.pageIndex + 1} of{' '}
            {table.getPageCount()}
          </strong>
        </span>
        <span className='flex items-center gap-1'>
          | Go to page:
          <UIInput
            type='number'
            min='1'
            max={table.getPageCount()}
            defaultValue={table.getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0
              table.setPageIndex(page)
            }}
            className='w-16'
          />
        </span>
      </div>
      <p className='text-primary-500'>
        {table.getPrePaginationRowModel().rows.length} QR Codes in this page
      </p>
    </div>
  )
}

export default TablePagination
