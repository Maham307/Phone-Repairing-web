import React, { useEffect, useState } from 'react'
import "./Order.css"
import axios from 'axios';
import {toast} from 'react-toastify'
import bag from '../../assets/person.png'

const Order = ({url}) => {
  const [orders,setOrders] = useState([]);

  const fetchAllOrders = async()=>{
    const response = await axios.get(url+'/api/order/list')
    if(response.data.success){
      setOrders(response.data.data);
      console.log(response.data.data);
    }else{
      toast.error('Error')
    }
  }

  const statusHandler = async(event,orderId)=>{
    const response= await axios.post(url+'/api/order/status',{
      orderId,
      status:event.target.value
    })
    if(response.data.success){
      await fetchAllOrders();
    }
  }

  useEffect(()=>{
    fetchAllOrders();
  },[])
  return (
    <div className='order add'>
      <h3>Order page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
          <div key={index} className='orderItem'> 
          <img src={bag} alt="" />
          <div>
            <p className='orderItem-phone'>
              {order.item.map((item,index)=>{
                if(index=== order.item.length-1){
                  return item.name + ' x ' + item.quantity
                }else{
                  return item.name + ' x ' + item.quantity + ',' 
                }
              })}
            </p>
            <p className='orderItem-name'>
              {order.address.firstName+' '+order.address.lastName}
            </p>
            <div className="orderItem-address">
              <p>{order.address.address+', '}</p>
              <p>{order.address.city+', '+order.address.state+', '+order.address.country+', '+order.address.zipcode}</p>
            </div>
            <p className='orderItem-phone'>{order.address.phone}</p>
          </div>
              <p>Items: {order.item.length}</p>
              <p>${order.serviceCharges}</p>
              <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
                <option value="Phone Repairing">Phone Repairing</option>
                <option value="Out for Repairing">Out for Repairing</option>
                <option value="Repaired">Repaired</option>
              </select>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Order
