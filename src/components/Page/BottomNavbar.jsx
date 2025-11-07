import React from 'react'
const BottomNavbar = () => {
  return (
    <div className='w-full mt-4 pt-6 pb-6 bg-gradient-to-r from-blue-500/70 via-blue-600/60 to-purple-900/90 border-t border-purple-900/30 backdrop-blur-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-center sm:justify-between flex-wrap gap-3 sm:gap-4 md:gap-6'>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>PayPal</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>coinbase</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>BINANCE</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>Revolut</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>EXODUS</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>BITFINEX</h2>
          <h2 className='text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg font-bold hover:text-white transition-colors cursor-pointer'>BLOCKCHAIN</h2>
        </div>
      </div>
    </div>
  )
}

export default BottomNavbar