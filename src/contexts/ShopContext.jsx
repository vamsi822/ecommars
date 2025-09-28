import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const currency = "$";
    const delivery_fee = 10;
    const backendURL = import.meta.env.VITE_BACKEND_URL;
    const [cartItems,setCartItems] = useState({});
    const [products,setProducts] = useState([]);
    const [token,setToken] = useState('');
    const navigate = useNavigate();

    const addToCart = async (itemId,size) => {
        if(!size){
            toast.error('Select the Product Size!!');
            return;
        }
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size]+=1;
            }
            else{
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);
        if(token){
            try {
                const response = await axios.post(backendURL+'/api/cart/add',{itemId,size},{headers:{token}});
                if(response.data.success){
                    toast.success(response.data.message)
                }
                else{
                    toast.error(response.data.message)
                }
            } catch (error) {
                console.log("Error Adding to Cart _ShopContext.js : ",error);
                toast.error(error.message)
            }
        }
    }


    const getProductsData = async () => {
        try {
            const response = await axios.get(backendURL+"/api/products/list");
            if(response.data.success){
                setProducts(response.data.products)
            }
            else{
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log("Error Retreiveing Products List _ShopContext.jsx",error);
            toast.error(error.message);
        }
    }

    const updateQuantity = async(itemId,size, quantity) => {
        let cartData = structuredClone(cartItems);
        cartData[itemId][size] = quantity;
        if(token){
            try{
                await axios.post(backendURL+'/api/cart/update',{itemId,size,quantity},{headers:{token}});
                getUserCart(localStorage.getItem('token'))
            }
            catch(error){
                console.log(error);
                toast.error(error.message);
            }
        }
        else{
            toast.error("Please Login to Add items to the cart!")
        }
    }

    const getCartCount = () => {
        let totalCount = 0;
        console.log(cartItems)
        for (const items in cartItems){
            for( const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalCount+=cartItems[items][item]
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }
        return totalCount;
    }
    const getUserCart = async (token) => {
        try{
            const response = await axios.post(backendURL+"/api/cart/get",{},{headers:{token}});
            if(response.data.success){
                setCartItems(response.data.cartData);
            }
            else{
                toast.error(response.data.message);
            }
        }
        catch(error){
            console.log(error);
            toast.error(error.message)
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems){
            let iteminfo = products.find((product)=>product._id === items);
            for( const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalAmount += iteminfo.price * cartItems[items][item]
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }
        return totalAmount;
        
    }    
    useEffect(()=>{
        getProductsData()
        if(!token && localStorage.getItem("token"))
            setToken(localStorage.getItem("token"));
            getUserCart(localStorage.getItem('token'))
    },[])

    const value = {
        currency,delivery_fee,backendURL,cartItems,setCartItems,products,setProducts,
        token,setToken,navigate,addToCart,updateQuantity,getCartAmount, getCartCount, getUserCart
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider