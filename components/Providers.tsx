'use client'

import React from 'react'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from '../store'

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Provider store={store}>
      {children}
      <Toaster position='top-center' reverseOrder={false} />
    </Provider>
  )
}

export default Providers
