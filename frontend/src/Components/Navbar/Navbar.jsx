import React, { useState, useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/ifix-logo.png';
import cart from '../Assets/cart-icon.png';
import profile from '../Assets/profile.png';
import bag from '../Assets/bag.png'
import logout1 from '../Assets/logout.png'
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../Context/Contax'

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("shop");
  const { getTotalAmount, token,setToken } = useContext(StoreContext);
  const navigate = useNavigate();
  
  const logout = () =>{
   localStorage.removeItem("token") 
   setToken("");
    navigate("/")
  }

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <Link to='/'><img src={logo} alt="logo" className='logo' /></Link>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: 'none' }} to='/'>Shop</Link>
          {menu === "shop" && <hr className='hr-custom' />}
        </li>
        <li onClick={() => setMenu("mobiles")}>
          <Link style={{ textDecoration: 'none' }} to='/mobiles'>Mobiles</Link>
          {menu === "mobiles" && <hr className='hr-custom' />}
        </li>
        <li onClick={() => setMenu("accessories")}>
          <Link style={{ textDecoration: 'none' }} to='/accessories'>Accessories</Link>
          {menu === "accessories" && <hr className='hr-custom' />}
        </li>
        <li onClick={() => setMenu("laptops")}>
          <Link style={{ textDecoration: 'none' }} to='/laptops'>Laptops</Link>
          {menu === "laptops" && <hr className='hr-custom' />}
        </li>
      </ul>

      <div>
        <ul className="nav-login-cart">
          {!token? <button onClick={() => setShowLogin(true)}>Login</button>
          :<div className='navbar-profile'>
            <img src={profile} alt="" />
            <ul className="nav-profile-dropdown">
              <li onClick={()=>navigate('/myorders')}><img src={bag} /><p>Orders</p></li>
              <hr />
              <li onClick={logout}><img src={logout1} /><p>Logout</p></li>
            </ul>
            </div>}
         
          <Link to='/cart'><img src={cart} alt="cart" className='icon' /></Link>
          <div className={getTotalAmount()===0 ? "" : "dot"}></div>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
