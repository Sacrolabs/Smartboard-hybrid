'use client'

import React from 'react'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from '../store'
import ScrollToTop from './ScrollToTop'

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Provider store={store}>
      <ScrollToTop />
      {children}
      <Toaster position='top-center' reverseOrder={false} />
    </Provider>
  )
}

export default Providers
