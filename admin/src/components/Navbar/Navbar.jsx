import React from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png";
import admin from "../../assets/admin.png";

const Navbar = () => {
  return (
    <div className='navbar'>
        <img className='logo' src={logo} alt="" />
        <img className='profile' src={admin} alt="" />
      
    </div>
  )
}

export default Navbar
