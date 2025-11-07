import React from 'react'
import LeftNavbar from './LeftNavbar'
import RightNavbar from './RightNavbar'
import CentreNavbar from './CentreNavbar'

const Navbar = () => {
  return (
    <div className='flex flex-col md:flex-row items-center justify-between mb-8 gap-4 md:gap-0'>
        <LeftNavbar/>
        <CentreNavbar/>
        <RightNavbar/>
    </div>
  )
}

export default Navbar