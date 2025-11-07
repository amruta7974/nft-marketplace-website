import React from 'react'
import Navbar from './Navbar'
import Centre from './Centre'
import BottomNavbar from './BottomNavbar'


const Page = () => {
  return (
    <>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        <Navbar/>
        <Centre/>
      </div>
      <BottomNavbar/>
    </>
  )
}

export default Page