import React from 'react'

const CentreNavbar = () => {
  return (
    <div className='flex items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 flex-wrap justify-center'>
      <h3 className='text-white text-sm sm:text-base font-medium cursor-pointer hover:text-purple-300 transition-all border-b-2 border-purple-500 pb-1 hover:scale-105'>Home</h3>
      <h3 className='text-white text-sm sm:text-base font-medium cursor-pointer hover:text-purple-300 transition-all hover:scale-105'>Explore</h3>
      <h3 className='text-white text-sm sm:text-base font-medium cursor-pointer hover:text-purple-300 transition-all hover:scale-105'>Marketplace</h3>
      <h3 className='text-white text-sm sm:text-base font-medium cursor-pointer hover:text-purple-300 transition-all hover:scale-105'>Artists</h3>
      <h3 className='text-white text-sm sm:text-base font-medium cursor-pointer hover:text-purple-300 transition-all hover:scale-105'>News</h3>
    </div>
  )
}

export default CentreNavbar