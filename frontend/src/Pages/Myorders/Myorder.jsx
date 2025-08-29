import React, { useContext, useEffect, useState } from 'react'
import './Myorder.css'
import { StoreContext } from '../../Components/Context/Contax';
import axios from 'axios';
import bag from '../../Components/Assets/bag.jpg'

const Myorder = () => {

    const {url, token} = useContext(StoreContext)
    const [data, setData] = useState([]);

    const fetchoOrders = async () =>{
        const response= await axios.post(url+"/api/order/userorders", {},{headers:{token}});
        setData(response.data.data);
        console.log(response.data.data)
    }

    useEffect(()=>{
        if(token){
            fetchoOrders();
        }
    },[token])
  return (
    <div className='myOrders'>
        <h2>My Orders</h2> 
        <div className="container">
            {data.map((order,index)=>{
                return (
                    <div key={index} className='myOrders-order'>
                        <img src={bag} alt="" />
                        <p>{order.item.map((item,index)=>{
                            if(index=== order.item .length-1){
                                return item.name+"x"+item.quantity
                            }else{
                               return item.name+"x"+item.quantity+"," 
                            }
                        })}</p>
                        <p>${order.serviceCharges}.00</p>
                        <p>items: {order.item.length}</p>
                        <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                        <button onClick={fetchoOrders}>Track Order</button>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default Myorder
