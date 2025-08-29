import React from 'react'
import './Footer.css'
import logo from "../Assets/logo.png"
import facebook from "../Assets/facebook.webp"
import insta from "../Assets/insta.webp"
import twitter from "../Assets/twitter.webp"

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={logo} alt='' />
                <p>Fast, reliable, and affordable phone repairs. At iFix, we bring your device back to life in no time!</p>
                <div className='footer-social-icon'>
                    <img src={facebook} alt=''/>
                    <img src={insta} alt=''/>
                    <img src={twitter} alt=''/>
                </div>

            </div>
            <div className="footer-content-center">
                <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact Us</li>
                    <li>Comming</li>
                </ul>
                
            </div>

            <div className="footer-content-right">
                <h2>Get In Touch</h2>
                <ul>
                    <li>+1-234-567-8910</li>
                    <li>contac@ifix.com</li>
                </ul>

            </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright 2025 © iFix.com. All rights reserved.</p>
      
    </div>
  )
}

export default Footer
