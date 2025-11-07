import React from 'react'
import CentreLeft from './CentreLeft'
import CentreRight from './CentreRight'

const Centre = () => {
  return (
    <div className='flex flex-col lg:flex-row gap-6 md:gap-8 mb-4'>
     <CentreLeft/>
     <CentreRight/>
    </div>
  )
}

export default Centre