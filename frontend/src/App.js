import './App.css';
import Navbar from './Components/Navbar/Navbar';
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Pages/Home/Home';
import Cart from './Pages/Home/Cart/Cart'

import Footer from './Components/Footer/Footer';
import { useState } from 'react';
import Loginpopup from './Components/Loginpopup/Loginpopup';
import Placeorder from './PlaceOrder/Placeorder';
import Verify from './Pages/Verify/Verify';
import Myorder from './Pages/Myorders/Myorder';

function App() {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <>
    {showLogin?<Loginpopup setShowLogin={setShowLogin}/>:<></>}
    <div>
     <Navbar setShowLogin={setShowLogin}/>
     
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/placeorder' element={<Placeorder/>}/>
        <Route path='/verify' element={<Verify/>}/>
        <Route path='/myorders' element={<Myorder/>} />

      </Routes>
    </div>
    <Footer/>
    </>
  );
}

export default App;  