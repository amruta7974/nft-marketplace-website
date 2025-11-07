import React from 'react'

const CentreRight = () => {
  return (
    <div className='flex-1 flex justify-center lg:justify-end w-full'>
      <div className='w-full max-w-md mx-auto lg:mx-0 bg-gradient-to-br from-purple-900/80 to-blue-900/80 rounded-3xl overflow-hidden shadow-2xl border border-purple-500/30 backdrop-blur-sm hover:shadow-purple-500/50 hover:scale-[1.02] transition-all duration-300'>
        {/* NFT Image Container */}
        <div className='relative w-full min-h-[320px] h-[400px] sm:h-[450px] md:h-96 overflow-hidden'>
          <img 
            src="https://i.ytimg.com/vi/W2r1Ajs1SiQ/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFQgPShyMA8=&rs=AOn4CLBenjcto7FcYowRxjp0ZfySUMz-vA" 
            alt="NFT Art" 
            className='w-full h-full object-cover object-center'
          />
        </div>

        {/* Card Info Overlay */}
        <div className='p-4 sm:p-6 md:p-9 bg-gradient-to-t from-black/80 to-transparent'>
          <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-4'>
            {/* Left Side - Ending Time */}
            <div className='flex-1'>
              <h4 className='text-gray-400 text-xs mb-1'>Ending in:</h4>
              <h4 className='text-white text-lg sm:text-xl font-bold mb-2'>1h 20m 30s</h4>
              <button className='w-full px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white text-xs sm:text-sm font-semibold hover:from-purple-700 hover:to-blue-700 transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/50'>
                Place a bid
              </button>
            </div>

            {/* Right Side - Highest Bid */}
            <div className='flex-1'>
              <h4 className='text-gray-400 text-xs mb-1'>Highest Bid:</h4>
              <h4 className='text-white text-lg sm:text-xl font-bold mb-2'>32.4 ETH</h4>
              <button className='w-full px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-white rounded-lg text-white text-xs sm:text-sm font-semibold hover:bg-white hover:text-purple-900 transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-white/20'>
                Purchase
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CentreRight
