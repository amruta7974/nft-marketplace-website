import React from 'react'

const LeftNavbar = () => {
  return (
    <div className='flex items-center gap-1 sm:gap-2'>
        <h2 className='text-white text-xl sm:text-2xl font-bold'>PLAY</h2>
        <button className='px-2 sm:px-3 py-0.5 sm:py-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-md text-white text-xs sm:text-sm font-semibold'>
          NFT
        </button>
    </div>
  )
}

export default LeftNavbar