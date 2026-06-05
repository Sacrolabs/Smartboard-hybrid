import React, { Suspense } from 'react'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'

export default function ChromeLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense>
      <Header />
      <main>{children}</main>
      <Footer />
    </Suspense>
  )
}
