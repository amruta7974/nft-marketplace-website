import React from 'react'

const RightNavbar = () => {
  return (
   <div className='flex items-center gap-2 sm:gap-3 md:gap-4'>
    <button className='px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border border-white rounded-lg text-white hover:bg-white hover:text-purple-900 transition-all flex items-center gap-1 sm:gap-2 hover:scale-105 active:scale-95 hover:shadow-white/20 text-xs sm:text-sm'>
      <span className='text-sm sm:text-base'>🔍</span>
      <span className='hidden sm:inline'>Search</span>
    </button>
    <button className='px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:scale-105 active:scale-95 hover:shadow-purple-500/50 text-xs sm:text-sm'>
      Register
    </button>
   </div>
  )
}

export default RightNavbar