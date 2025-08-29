import React, { useState } from 'react'
import Hero from '../../Components/Hero'
import Brands from '../../Components/Brands/Brands'
import PhoneDisplay from '../../Components/PhoneDispay/PhoneDisplay';

const Home = () => {
  const [category, setCategory] = useState('All');
  return (
    <div>
      <Hero/>
      <Brands category={category} setCategory={setCategory}/>
      <PhoneDisplay category={category}/>
    </div>
  )
}

export default Home