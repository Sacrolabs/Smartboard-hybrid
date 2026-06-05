import React, { useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef
} from '@tanstack/react-table'
import { IUserList } from '../../../types/user-list'

interface UsersTableProps {
  data: IUserList[]
}

export const UsersTable: React.FC<UsersTableProps> = ({ data }) => {
  const columns = useMemo<ColumnDef<IUserList, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        meta: 'text'
      },
      {
        accessorKey: 'name',
        header: 'Name',
        meta: 'text'
      },
      {
        accessorKey: 'email',
        header: () => 'Email',
        meta: 'text'
      },
      {
        accessorKey: 'role',
        header: () => 'Role',
        meta: 'text'
      },
      {
        accessorKey: 'auth_id',
        header: () => 'Auth ID',
        meta: 'text'
      },
      {
        accessorKey: 'provider',
        header: () => 'Provider',
        meta: 'text'
      },
      {
        accessorKey: 'subscription_type',
        header: () => 'Account Type',
        meta: 'text'
      },
      {
        accessorKey: 'created_at',
        header: () => 'Created At',
        meta: 'text',
        cell: (info) => {
          const dateString = info.getValue()
          return new Date(dateString).toLocaleString()
        }
      }
    ],
    []
  )

  const table = useReactTable<IUserList>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className='relative overflow-x-auto shadow-md sm:rounded-lg my-5 border border-solid border-primary-200'>
      <table className='w-full text-sm text-left rtl:text-right text-primary-500 shadow-sm'>
        <thead className='text-xs text-gray-700 uppercase bg-gray-100'>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  scope='col'
                  className='px-3 py-2 min-w-28 align-top'
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className='divide-y divide-gray-200'>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className='hover:bg-gray-50'>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className='px-3 py-2 break-all min-w-20'>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
