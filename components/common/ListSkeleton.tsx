import React from 'react'

interface IListSkeleton {
  items?: number
}

export const ListSkeleton: React.FC<IListSkeleton> = ({ items = 8 }) => {
  return (
    <div
      role='status'
      className='mx-auto max-w-[1000px] animate-pulse rounded py-20'
    >
      <div className='container'>
        {[...Array(items)].map((_, index) => (
          <div
            key={index}
            className='mx-auto mb-5 h-10 w-full rounded-lg bg-gray-200'
          />
        ))}
      </div>
    </div>
  )
}
