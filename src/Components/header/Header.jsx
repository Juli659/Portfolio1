import { useState } from 'react';
import Logo from '../../assets/logo2.png'
import { links } from '../../Data';
import ScrollLink from '../links/ScrollLink';
import { RiCloseFill, RiTelegram2Fill,  RiMenu3Fill} from "react-icons/ri";
import {Link} from 'react-scroll'
import { animateScroll } from 'react-scroll';

import './header.css'


const Header = () => {
  const [showMenu, setShowMenu] = useState(false)

  const scrollTop = () => {
    animateScroll.scrollToTop();
  };

  return (
    <header className="header">
        <nav className="nav container">
    <a href='/' className='nav-logo'>
    <img src={Logo} alt='' className='nav-logo-img'/>
    </a>

    <div className={`${showMenu ? 'show-menu' : '' } nav-menu`}>
      <ul className='nav-list'>
      {links.map((link, index) => {
            return(
              <li className='nav-item' key={index}>
                <ScrollLink 
                to={link} 
                name={link} 
                extraPops={{ spy: true}}
                className='nav-link' />
              </li>
            )
      })}

       
      </ul>
      
      <RiCloseFill className='nav-close' />
    </div>

    <div className='nav-buttons'>
      <ScrollLink 
      to="booking" 
      name="Book Now" 
      extraPops={{ offset: -50 }}
      className='button nav-button'
      >
        <RiTelegram2Fill className='button-icon'/>
      </ScrollLink>

      <RiMenu3Fill className='nav-toggle' 
      onClick={() => setShowMenu(!showMenu)}/>
      </div>
    </nav>
    </header>
  )
}

export default Header