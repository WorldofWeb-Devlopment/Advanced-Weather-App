import React, { useState } from 'react'
import images from './assets/images/logo.svg'
import setting from './assets/images/icon-units.svg'
import { IoIosArrowDown,IoIosArrowUp } from "react-icons/io";
import './Nav.css'
import Dropdown from './Dropdown';

function Nav() {
    const [isopen,setIsOpen] = useState(false)
  return (
    <>
    <div className='nav'>
      <img src={images} alt="Logo" />
      <div className="units">
        <img src={setting} alt="Settings" />
        <a className='unit-label'>Units </a>
        <span onClick={() => setIsOpen(!isopen)}>{isopen ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
      {isopen && <Dropdown />}
      </div>
    </div>
      <h1>How's the sky looking today?</h1>
    </>
  )
}

export default Nav
