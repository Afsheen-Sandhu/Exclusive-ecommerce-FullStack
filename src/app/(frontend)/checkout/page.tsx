

import { Checkout } from '@/components/checkout'
import React from 'react'

export default function CheckoutPage() {
  return (
    <div className='flex flex-col md:flex-row md:gap-10 pt-10 min-h-screen px-4 md:px-15'>
      <Checkout />
    </div>
  )
}
