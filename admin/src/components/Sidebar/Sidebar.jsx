import React from 'react'
import "./Sidebar.css"
import add from "../../assets/done.png";
import order from "../../assets/orderdone.png";
import { NavLink } from 'react-router-dom';


const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className="sidebar-options">
            <NavLink to='/add' className="sidebar-option">
                <img src={add} alt="" />
                <p>Add items</p>
            </NavLink>
            <NavLink to='/list' className="sidebar-option">
                <img src={order} alt="" />
                <p>List items</p>
            </NavLink>
            <NavLink to='order' className="sidebar-option">
                <img src={order} alt="" />
                <p>Order</p>
            </NavLink>
        
        </div>
      
    </div>
  )
}

export default Sidebar
