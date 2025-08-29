import React, { useContext } from 'react'
import './Phonedispay.css'
import { StoreContext } from '../Context/Contax'
import Phoneitem from '../Phoneitem/Phoneitem'

const PhoneDisplay = ({category}) => {
     const {phoneitem} = useContext(StoreContext);
     
  return (
    <div className='phone-display' id='phone-display'>
        <h2>Top Repairs Near You</h2>
        <div className='phone-display-list'>
            {phoneitem.map((item,index)=>{
                console.log(item.category);
                
                if(category === "All" || category.toLowerCase() === item.category.toLowerCase()){
                    return <Phoneitem key={index} id={item._id} name={item.name} image={item.image} serviceCharges={item.serviceCharges} />

                }
            })}

        </div>
      
    </div>
  )
}

export default PhoneDisplay
