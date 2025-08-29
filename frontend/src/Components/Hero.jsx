import React from 'react'
import './Hero.css'
import Cover from '../Components/Assets/slideshow1.png'

const Hero = () => {
  return (
    <div className='hero'>
        <img src={Cover} className='banner-img' alt=''></img>
      <div className="hero-left">
        <h2>Best Price <span>This Year</span></h2>
        <p>Cracked Screen?</p>
        <p>Dead Battery?</p>
        <p>We've Got You Covered.</p>
        <div className='hero-latest-btn'>
            <button>Repair Now</button>
        </div>



      </div>

      <div className="hero-right">
        <img src={Cover}></img>
      </div>
    </div>
  )
}

export default Hero
