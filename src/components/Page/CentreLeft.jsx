import React from 'react'

const CentreLeft = () => {
  return (
    <div className='flex-1 space-y-6'>
      {/* Main Heading Section */}
      <div className='space-y-3'>
        <h1 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg'>
          Discover, Collect and Sell Dope Art and NFTs
        </h1>
        <h4 className='text-gray-300 text-base sm:text-lg md:text-xl'>
          <span>The world's largest digital marketplace for crypto collection and non fungible tokens (NFTs)</span>
        </h4>
      </div>

      {/* Action Buttons Section */}
      <div className='flex items-center gap-2 sm:gap-3 md:gap-4 flex-wrap'>
        <button className='px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white text-sm sm:text-base font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:scale-105 active:scale-95 hover:shadow-purple-500/50'>
          Discover
        </button>
        <button className='px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 border-2 border-white rounded-lg text-white text-sm sm:text-base font-semibold hover:bg-white hover:text-purple-900 transition-all hover:scale-105 active:scale-95 hover:shadow-white/20'>
          Create
        </button>
        <div className='flex items-center gap-1 sm:gap-2 text-white cursor-pointer hover:text-purple-300 transition-all hover:scale-105 group'>
          <span className='text-xl sm:text-2xl group-hover:scale-110 transition-transform'>▶</span>
          <h5 className='text-sm sm:text-base font-medium'>Watch a video</h5>
        </div>
      </div>

      {/* Statistics Section */}
      <div className='flex gap-2 sm:gap-3 md:gap-4 flex-wrap'>
        <div className='flex-1 min-w-[120px] sm:min-w-[150px] bg-gradient-to-br from-purple-800/50 to-blue-800/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 hover:scale-105 transition-all duration-300 cursor-pointer'>
          <h2 className='text-white text-2xl sm:text-3xl font-bold'>27K +</h2>
          <span className='text-gray-300 text-xs sm:text-sm'>Art Works</span>
        </div>
        <div className='flex-1 min-w-[120px] sm:min-w-[150px] bg-gradient-to-br from-purple-800/50 to-blue-800/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 hover:scale-105 transition-all duration-300 cursor-pointer'>
          <h2 className='text-white text-2xl sm:text-3xl font-bold'>20K +</h2>
          <span className='text-gray-300 text-xs sm:text-sm'>Auctions</span>
        </div>
        <div className='flex-1 min-w-[120px] sm:min-w-[150px] bg-gradient-to-br from-purple-800/50 to-blue-800/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 hover:scale-105 transition-all duration-300 cursor-pointer'>
          <h2 className='text-white text-2xl sm:text-3xl font-bold'>7K +</h2>
          <span className='text-gray-300 text-xs sm:text-sm'>Artists</span>
        </div>
      </div>

      {/* Active Users Section */}
      <div className='flex items-center gap-2 sm:gap-3 md:gap-4'>
        <div className='flex -space-x-2 sm:-space-x-3'>
          <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 border-2 border-purple-900 hover:scale-110 transition-transform cursor-pointer z-10'></div>
          <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-2 border-purple-900 hover:scale-110 transition-transform cursor-pointer z-20'></div>
          <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 border-2 border-purple-900 hover:scale-110 transition-transform cursor-pointer z-30'></div>
          <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-purple-900 hover:scale-110 transition-transform cursor-pointer z-40'></div>
          <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 border-2 border-purple-900 hover:scale-110 transition-transform cursor-pointer z-50'></div>
        </div>
        <div>
          <h2 className='text-white text-2xl sm:text-3xl font-bold'>40K +</h2>
          <span className='text-gray-300 text-xs sm:text-sm'>Active Users</span>
        </div>
      </div>
    </div>
  )
}

export default CentreLeft
