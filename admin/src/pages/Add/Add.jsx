import React, { useState } from 'react'
import "./Add.css"
import upload from "../../assets/upload.png";
import axios from 'axios';
import { toast } from 'react-toastify';

const Add = ({url}) => {
 
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    serviceCharges: "",
    category: "iPhone"
  });
  
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("serviceCharges", Number(data.serviceCharges));
    formData.append("category", data.category);
    formData.append("image", image);

    
      const response = await axios.post(`${url}/api/phone/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data.success) {
        console.log("✅ Product added:", response.data);

        // reset form
        setData({
          name: "",
          serviceCharges: "",
          category: "iPhone"
        });
        setImage(false);
         toast.success(response.data.message)
      } else {
        toast,error(response.data.message)
      }
    
    
  };


  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        
        {/* Upload Section */}
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor='image'>
            <img src={image ? URL.createObjectURL(image) : upload} alt="upload" />
          </label>
          <input onChange={(e) => setImage(e.target.files[0])} type='file' id='image' hidden required />
        </div>
        
        {/* Product Name */}
        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input onChange={onChangeHandler} value={data.name} type='text' name='name' placeholder='Type Here' required />
        </div>
        
        {/* Category + Price */}
        <div className="add-category-price">
          <div className="add-category">
            <p>Product Category</p>
            <select onChange={onChangeHandler} name="category" value={data.category} required>
              <option value="iphone">iPhone</option>
              <option value="samsung">Samsung</option>
              <option value="google-pixel">Google Pixel</option>
              <option value="poco">Poco</option>
              <option value="nokia">Nokia</option>
              <option value="tecno">Tecno</option>
              <option value="mi">Mi</option>
              <option value="motorola">Motorola</option>
              <option value="oppo">Oppo</option>
            </select>
          </div>

          <div className="add-price">
            <p>Service Charges</p>
            <input onChange={onChangeHandler} value={data.serviceCharges} type='number' name='serviceCharges' placeholder='$10' required />
          </div>
        </div>
        
        {/* Submit Button */}
        <button type='submit' className='add-button'>Add</button>
      </form>
    </div>
  )
}

export default Add
