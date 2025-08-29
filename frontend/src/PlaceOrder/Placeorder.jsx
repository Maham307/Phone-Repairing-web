import React, { useContext,  useEffect,  useState } from 'react'
import { StoreContext } from '../Components/Context/Contax'
import './Placeorder.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const Placeorder = () => {
  const {getTotalAmount, token, phoneitem, cartItem,url}=useContext(StoreContext)
  
  const [data, setData]= useState({
    firstName:"",
    lastName:"",
    email:"",
    address:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:"",
  })

  const onChangeHandler=(event)=>{
    const name= event.target.name;
    const value= event.target.value;
    setData(data=>({...data,[name]:value}))
  }
   
  const placeOrder = async (event) =>{
    event.preventDefault();
    let orderItems = [];
    phoneitem.map((item)=>{
      if (cartItem[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItem[item._id];
        orderItems.push(itemInfo)
      }
    })
   
    let orderData = {
      address:data,
      item:orderItems,
      serviceCharges:getTotalAmount()+2,
    }
    let response = await axios.post(url+"/api/order/place", orderData,{headers:{token}});
    if(response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
    }else{
      alert("Error")
    }
    
  }
const navigate = useNavigate();

  useEffect(()=>{
    if(!token){
      navigate('/cart')
    }else if(getTotalAmount()===0){
      navigate('/cart')
    }
  },[token])

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
      <p className="title">You're Phone will be Repair in</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text"  placeholder='First name'/>
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last name'/>
        </div>
      <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Enter email'/>
      <input required name='address' onChange={onChangeHandler} value={data.address} type="text" placeholder='Address' />
      <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city} type="text"  placeholder='City'/>
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text"  placeholder='Zip-code'/>
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country'/>
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone'/>
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
           <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalAmount()}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <p>Comming Charges</p>
              <p>${getTotalAmount()===0?0:2}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <p>Total</p>
              <p>${getTotalAmount()===0?0: getTotalAmount()+2}</p>
            </div>
          </div>
           <button type='submit'>Place Order</button>
        </div>
      </div>
      
    </form>
  )
}

export default Placeorder
