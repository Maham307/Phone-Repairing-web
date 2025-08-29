import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ url }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/phone/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Error fetching phones");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  const removePhone = async (phoneID) => {
    try {
      const response = await axios.post(`${url}/api/phone/remove`, { id: phoneID });
      if (response.data.success) {
        toast.success(response.data.message);
        fetchList(); // refresh list only after successful delete
      } else {
        toast.error("Error deleting phone");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while deleting");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Phone List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Service Charges</b>
          <b>Action</b>
        </div>

        {list.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: "20px" }}>No phones found.</p>
        ) : (
          list.map((item, index) => (
            <div key={index} className="list-table-format">
              <img src={`${url}/image/${item.image}`} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.serviceCharges}</p>
              <p
                onClick={() => removePhone(item._id)}
                className="cursor"
                style={{ color: "red", cursor: "pointer" }}
              >
                X
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default List;
