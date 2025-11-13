import React from 'react'
import logo from '../../assets/image.jpeg'
import {Button} from '../ui/button'
const Header = () => {
  return (
    <div className='flex items-center justify-between px-10 shadow'>
        <img src={logo} alt="SlideX Logo" style={{ width: '150px', height: '60px' }} />
        <Button>Get Started</Button>
    </div>
  )
}

export default Header