import React, { useContext } from 'react';
import './Phoneitem.css';
import add from '../Assets/add.png';
import addg from '../Assets/addg.webp';
import min from '../Assets/remove.png';
import { StoreContext } from '../Context/Contax';

const Phoneitem = ({ id, name, image, serviceCharges }) => {
  const { cartItem, addToCart, removeFromCart, url } = useContext(StoreContext);

  const count = cartItem[id] || 0;

  return (
    <div className='phone-item'>
      <div className="phone-item-image-container">
        <img className='phone-item-image' src={`${url}/image/${image}`} alt={name} />

        {count === 0 ? (
          <img
            className='addd'
            onClick={() => addToCart(id)}
            src={add}
            alt='Add'
          />
        ) : (
          <div className='phone-item-counter'>
            <img
              onClick={() => removeFromCart(id)}
              src={min}
              className="min"
              alt='Remove'
            />
            <p>{count}</p>
            <img
              onClick={() => addToCart(id)}
              src={addg}
              className='addg'
              alt='Add More'
            />
          </div>
        )}
      </div>

      <div className="phone-item-info">
        <p className="phone-item-name">{name}</p>
        <p className='phone-item-service_charges'>
          Service Charges: ${Number(serviceCharges).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default Phoneitem;
