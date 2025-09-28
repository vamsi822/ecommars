import React, { useContext, useEffect } from 'react'
import {ShopContext} from '../contexts/ShopContext'
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
const Verify = () => {
  const {navigate,token,setCartItems,backendURL} = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const success = searchParams.get('success'); 
  const orderId = searchParams.get('orderId');
  
  const verifyPayement = async () => {
    try{
      if(!token){
        return null;
      }
      const response = await axios.post(backendURL+'/api/order/verifyStripe',{success,orderId},{headers:{token}});
      if(response.data.success){
        toast.success(response.data.message);
        setCartItems({});
        navigate('/orders');
      }
      else{
        toast.error(response.data.message);
        navigate('/cart');
      }
    }
    catch(error){

      console.log(error);
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    verifyPayement()
  },[token])

  return (
    <div></div>
  )
}

export default Verify