import React from 'react'
import navlogo from '/public/images/nav-logo.svg'

const NavBar = () => {
  return (
    <nav className='fixed top-0 left-0 z-50 md:p-9 p-3'>
        <img src={navlogo} alt="navlogo" className='md:w-22 w-20' />
    </nav>
  )
}

export default NavBar