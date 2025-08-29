import React from 'react';
import { menu_list } from '../Assets/Assets';
import './Brands.css';

const Brands = ({ category, setCategory }) => {
  return (
    <div className='brands' id="brands">
      <h1>Brands</h1>
      <hr />
      <div className='Brands-list'>
        {menu_list.map((item, index) => {
          return (
            <div
              key={index}
              className='brands-list-item'
              onClick={() =>
                setCategory(prev => (prev === item.menu_name ? 'All' : item.menu_name))
              }
            >
              <img
                className={category === item.menu_name ? 'active' : ''}
                src={item.menu_image}
                alt={item.menu_name || 'Brand'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Brands;
