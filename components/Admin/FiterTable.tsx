import { Column } from '@tanstack/react-table'
import DebouncedInput from '../common/DebouncedInput'

const FilterTable = ({ column }: { column: Column<any, unknown> }) => {
  const columnFilterValue = column.getFilterValue()

  const { meta } = column.columnDef ?? {}

  const handleFilterStatus = (val: string) => {
    if (val === '') {
      column.setFilterValue(val)
    } else {
      column.setFilterValue(JSON.parse(val))
    }
  }

  switch (meta) {
    case 'range':
      return (
        <div>
          <div className='flex space-x-2'>
            {/* See faceted column filters example for min max values functionality */}
            <DebouncedInput
              type='number'
              value={(columnFilterValue as [number, number])?.[0] ?? ''}
              onChange={(value) =>
                column.setFilterValue((old: [number, number]) => [
                  value,
                  old?.[1]
                ])
              }
              placeholder='Min'
              className='w-24 border shadow rounded'
            />
            <DebouncedInput
              type='number'
              value={(columnFilterValue as [number, number])?.[1] ?? ''}
              onChange={(value) =>
                column.setFilterValue((old: [number, number]) => [
                  old?.[0],
                  value
                ])
              }
              placeholder='Max'
              className='w-24 border shadow rounded'
            />
          </div>
          <div className='h-1' />
        </div>
      )
    case 'active':
      return (
        <select
          className='mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-2 px-3 text-sm/6 text-primary-800 focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
          onChange={(e) => handleFilterStatus(e.target.value)}
          value={columnFilterValue?.toString()}
        >
          {/* See faceted column filters example for dynamic select options */}
          <option value=''>All</option>
          <option value='true'>Active</option>
          <option value='false'>In Active</option>
        </select>
      )
    case 'mapped':
      return (
        <select
          className='mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-2 px-3 text-sm/6 text-primary-800 focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
          onChange={(e) => handleFilterStatus(e.target.value)}
          value={columnFilterValue?.toString()}
        >
          {/* See faceted column filters example for dynamic select options */}
          <option value=''>All</option>
          <option value='true'>Mapped</option>
          <option value='false'>Not Mapped</option>
        </select>
      )
    case 'shipped':
      return (
        <select
          className='mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-2 px-3 text-sm/6 text-primary-800 focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
          onChange={(e) => handleFilterStatus(e.target.value)}
          value={columnFilterValue?.toString()}
        >
          {/* See faceted column filters example for dynamic select options */}
          <option value=''>All</option>
          <option value='true'>Shipped</option>
          <option value='false'>Not Shipped</option>
        </select>
      )
    case 'can_create_form':
      return (
        <select
          className='mt-2 block w-full rounded-lg border-none bg-primary-800/5 py-2 px-3 text-sm/6 text-primary-800 focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25'
          onChange={(e) => handleFilterStatus(e.target.value)}
          value={columnFilterValue?.toString()}
        >
          {/* See faceted column filters example for dynamic select options */}
          <option value=''>All</option>
          <option value='true'>Enabled</option>
          <option value='false'>Disabled</option>
        </select>
      )
    case 'text':
      return (
        <DebouncedInput
          className='shadow bg-white p-1'
          onChange={(value) => column.setFilterValue(value)}
          placeholder='Search...'
          type='text'
          value={(columnFilterValue ?? '') as string}
        />
      )
    default:
      return null
  }
}

export default FilterTable
