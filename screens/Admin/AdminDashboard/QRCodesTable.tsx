import React from 'react'
import { Cell, flexRender, useReactTable } from '@tanstack/react-table'
import UIButton from '../../../components/ui/Button'
import UIInput from '../../../components/ui/Input'
import UISwitch from '../../../components/ui/Switch'
import FilterTable from '../../../components/Admin/FiterTable'
import IndeterminateCheckbox from '../../../components/Admin/IndeterminateCheckbox'
import DownloadMultipleQRs from '../../../components/Admin/DownloadMultipleQRs'
import { IQRCodesData } from '../../../types/qr-codes'
import { cn } from '../../../utils/cn'
import DebouncedInput from '../../../components/common/DebouncedInput'

interface QRCodesTableProps {
  table: ReturnType<typeof useReactTable<IQRCodesData>>
  handleEdit: (cell: Cell<IQRCodesData, unknown>, value: string) => void
  handleUpdate: (
    cell: Cell<IQRCodesData, unknown>,
    value: boolean | string
  ) => Promise<void>
  handleKeyDown: (
    cell: Cell<IQRCodesData, unknown>,
    key: string,
    columnId: 'order_id' | 'redirect_url'
  ) => void
  openQR: (row: IQRCodesData) => void
  debouncedIdFilter: string
  setIdFilter: React.Dispatch<React.SetStateAction<string>>
}

const QRCodesTable: React.FC<QRCodesTableProps> = ({
  table,
  handleEdit,
  handleUpdate,
  handleKeyDown,
  openQR,
  debouncedIdFilter,
  setIdFilter
}) => {
  return (
    <div className='relative overflow-x-auto shadow-md sm:rounded-lg my-5 border border-solid border-primary-200'>
      <table className='w-full text-sm text-left rtl:text-right text-primary-500'>
        <thead className='text-xs text-gray-700 uppercase bg-gray-100'>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                if (header.isPlaceholder) {
                  return null
                }

                // Download + Select All Column
                if (header.column.id === 'download_all') {
                  return (
                    <th
                      scope='col'
                      className='px-3 py-2 min-w-28 align-top'
                      key={header.id}
                      colSpan={header.colSpan}
                    >
                      <DownloadMultipleQRs table={table} />
                      <IndeterminateCheckbox
                        className='mt-5'
                        checked={table.getIsAllRowsSelected()}
                        indeterminate={table.getIsSomeRowsSelected()}
                        onChange={table.getToggleAllRowsSelectedHandler()}
                      />
                    </th>
                  )
                }

                // Regular Columns
                return (
                  <th
                    scope='col'
                    className='px-3 py-2 min-w-28 align-top'
                    key={header.id}
                    colSpan={header.colSpan}
                  >
                    <button
                      className={
                        header.column.getCanSort()
                          ? ' cursor-pointer select-none '
                          : ''
                      }
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {{
                        asc: <span className='font-bold text-lg'>↑</span>,
                        desc: <span className='font-bold text-lg'>↓</span>
                      }[header.column.getIsSorted() as string] ?? (
                        <span className='font-bold text-lg'>↕</span>
                      )}
                    </button>

                    {header.column.getCanFilter() && (
                      <div>
                        {header.column.id === 'id' ? (
                          <DebouncedInput
                            className='shadow bg-white p-1'
                            onChange={(value) => setIdFilter(value.toString())}
                            placeholder='Global Search...'
                            type='text'
                            value={debouncedIdFilter}
                          />
                        ) : (
                          <FilterTable column={header.column} />
                        )}
                      </div>
                    )}
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => {
            return (
              <tr className='bg-white border-b' key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  switch (cell.column.id) {
                    case 'shipped':
                      return (
                        <td key={cell.id} className='px-3 py-2 min-w-28'>
                          <UISwitch
                            checked={row.original.shipped}
                            onChange={() =>
                              handleUpdate(cell, !row.original.shipped)
                            }
                          />
                        </td>
                      )

                    case 'order_id':
                      return (
                        <td key={cell.id} className='px-3 py-2 min-w-28'>
                          <UIInput
                            disabled={!row.original.shipped}
                            value={row.original.order_id ?? ''}
                            onChange={(e) => handleEdit(cell, e.target.value)}
                            onKeyDown={(e) =>
                              handleKeyDown(cell, e.key, 'order_id')
                            }
                          />
                        </td>
                      )

                    case 'can_create_form':
                      return (
                        <td key={cell.id} className='px-3 py-2 min-w-28'>
                          <UISwitch
                            checked={row.original.can_create_form}
                            onChange={() =>
                              handleUpdate(cell, !row.original.can_create_form)
                            }
                          />
                        </td>
                      )

                    case 'redirect_url':
                      return (
                        <td
                          key={cell.id}
                          className='px-3 py-2 min-w-32 break-all'
                        >
                          <UIInput
                            disabled={!row.original.shipped}
                            value={row.original.redirect_url ?? ''}
                            onChange={(e) => handleEdit(cell, e.target.value)}
                            onKeyDown={(e) =>
                              handleKeyDown(cell, e.key, 'redirect_url')
                            }
                          />
                        </td>
                      )

                    case 'download_all':
                      // Individual row selection
                      return (
                        <td key={cell.id} className='px-3 py-2 min-w-28'>
                          <IndeterminateCheckbox
                            checked={row.getIsSelected()}
                            disabled={!row.getCanSelect()}
                            indeterminate={row.getIsSomeSelected()}
                            onChange={row.getToggleSelectedHandler()}
                          />
                        </td>
                      )

                    case 'view_qr':
                      return (
                        <td key={cell.id} className='px-3 py-2 min-w-28'>
                          <UIButton
                            className='bg-primary-100 text-primary-800'
                            onClick={() => openQR(row.original)}
                          >
                            View
                          </UIButton>
                        </td>
                      )

                    default:
                      return (
                        <td
                          key={cell.id}
                          className={cn(
                            'px-3 py-2 break-all min-w-20 ',
                            cell.column.id === 'id' && 'min-w-32'
                          )}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      )
                  }
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default QRCodesTable
