import React, { useContext } from 'react'
import { StoreContext } from '../../../Components/Context/Contax'
import './Cart.css'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const {cartItem, phoneitem, removeFromCart, getTotalAmount} = useContext(StoreContext);
  const navigate = useNavigate();
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Amount</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br/>
        <hr/>
        {phoneitem.map((item,index)=>{
          if(cartItem[item._id]>0){
            return(
              <div>
                <div key={item._id} className='cart-items-title cart-items-item'>
                <img src={`http://localhost:4000/image/${item.image}`} alt={item.name} />
                <p>{item.name}</p>
                <p>${item.serviceCharges}</p>
                <p>{cartItem[item._id]}</p>
                <p>${Number(item.serviceCharges) * cartItem[item._id]}</p>
                <p onClick={()=>removeFromCart(item._id)} className='cross'>x</p>
              </div>
              <hr/>
              </div>
            )
          }

        })}
      </div>
      <div className="cart-bottom">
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
           <button onClick={()=>navigate('/Placeorder')}>Proceed to Checkout</button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
          </div>
          <div className="cart-promocode-input">
            <input type='text' placeholder='Promo Code'/>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
