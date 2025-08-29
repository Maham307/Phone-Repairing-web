import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const [cartItem, setcartItem] = useState({});
    const [phoneitem, setPhoneitem] = useState([]);
    const [token, setToken] = useState("");
    const url = "http://localhost:4000";

    // Add to cart
    const addToCart = async (itemId) => {
        if (!cartItem[itemId]) {
            setcartItem((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setcartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
        if (token) {
            await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
        }
    };

    // Remove from cart
    const removeFromCart = async (itemId) => {
        setcartItem((prev) => {
            if (prev[itemId] > 1) {
                return { ...prev, [itemId]: prev[itemId] - 1 };
            } else {
                const updatedCart = { ...prev };
                delete updatedCart[itemId];
                return updatedCart;
            }
        });
        if (token) {
            await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
        }
    };

    // Total amount
    const getTotalAmount = () => {
        let totalAmount = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                let itemInfo = phoneitem.find((product) => String(product._id) === String(item));
                if (itemInfo) {
                    totalAmount += Number(itemInfo.serviceCharges) * cartItem[item];
                }
            }
        }
        return totalAmount;
    };

    // Fetch phone items from backend
    const fetchPhoneitem = async () => {
        const response = await axios.get(url + "/api/phone/list");
        setPhoneitem(response.data.data);
    };

    const loadCartData = async (token) => {
        const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } });
        setcartItem(response.data.cartData);
    };

    useEffect(() => {
        async function loadData() {
            await fetchPhoneitem();
            if (localStorage.getItem("token")) {
                setToken(localStorage.getItem("token"));
                await loadCartData(localStorage.getItem("token"));
            }
        }
        loadData();
    }, []);

    const contextValue = {
        phoneitem,
        cartItem,
        setcartItem,
        addToCart,
        removeFromCart,
        getTotalAmount,
        url,
        token,
        setToken,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
