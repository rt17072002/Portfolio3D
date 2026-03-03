import React, { useState, useEffect } from 'react'
import { navLinks } from '../constants'

const Navbar = () => {
    // const [scrolled, setScrolled] = useState(false);

    // useEffect(()=>{
    //     const handleScroll = ()=>{
    //         const isScrolled = window.scrollY > 10;
    //         setScrolled(true);
    //     }

    //     window.addEventListener("scroll", handleScroll);

    //     return ()=>window.removeEventListener("scroll", handleScroll);
    // },[])
  return (
    <header className={`navbar bg-linear-to-b from-black`}>
      <div className="inner">
        <a href="#hero" className="logo">
            Rajeev Tripathi
        </a>
        <nav className="desktop">
        <ul>
            {navLinks.map(({link, name})=>(
                <li key={name} className='group' >
                    <a href={link} >
                        <span>{name}</span>
                        <span className="underline"/>
                    </a>
                </li>
            ))}
        </ul>
        </nav>
        <a href="#contact" className="contact-btn group">
            <div className="inner">
                <span>Contact me</span>
            </div>
        </a>
      </div>
    </header>
  )
}

export default Navbar
