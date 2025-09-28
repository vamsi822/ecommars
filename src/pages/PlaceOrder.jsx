import React, { createRef, useContext, useState } from 'react'
import { ShopContext } from '../contexts/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');

  const { products, navigate, backendURL, token, cartItems,setCartItems, delivery_fee, getCartAmount } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: '',
  })

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(data => ({ ...data, [name]: value }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      let orderItems = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items));
            console.log(itemInfo)
            if (itemInfo) {
              itemInfo.size = item;   console.log(itemInfo)
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo)
            }
          }
        }
      }
      console.log(orderItems)
      // const initPay = (order) => {
      //   const options =  {
      //     key : import.meta.env.VITE_RAZORPAY_KEY_ID,
      //     amount : order.amount,
      //     currency : order.currency,
      //     name : 'Order Payment',
      //     description : 'Order Payment',
      //     order_id : order.id,
      //     receipt : order.receipt,
      //     handler : async (response) => {
      //       try {
      //         const {data} = await axios.post(backendURL+''):
      //       } catch (error) {

      //       }
      //     }
      //   }
      // }
      let orderData = {
        address: formData,
        items : orderItems,
        amount : getCartAmount() + delivery_fee
      }

      switch (method) {
        case 'cod':
          const response = await axios.post(backendURL + '/api/order/place', orderData, { headers: { token } });
          if (response.data.success) {
            setCartItems({});
            toast.success(response.data.message);
            navigate('/orders')
          }
          else {
            toast.error(response.data.message)
          }
          break;

        case 'stripe':
          const stripe = await axios.post(backendURL + '/api/order/stripe', orderData, { headers: { token } })
          if (stripe.data.success) {
            const session_url = stripe.data.url;
            window.location.replace(session_url);
          }
          else {
            toast.error(stripe.data.message)
          }
          break;

        default:
          toast.error("Select a payment Method");
          break;
      }
    }
    catch(error){
      console.log(error);
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className='text-xl sm:text-2xl my-3'>
          <Title mainTitle={"Delivery"} subHeading={"Information"} />
        </div>
        <div className="flex gap-3">
          <input type="text" name='firstName' value={formData.firstName} onChange={(e) => onchangeHandler(e)} required placeholder='First Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
          <input type="text" name='lastName' value={formData.lastName} onChange={(e) => onchangeHandler(e)} required placeholder='Last Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
        </div>
        <div className="flex gap-3">
          <input type="email" name='email' value={formData.email} onChange={(e) => onchangeHandler(e)} required placeholder='Email Address' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
          <input type="text" name='street' value={formData.street} onChange={(e) => onchangeHandler(e)} required placeholder='Street' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
        </div>
        <div className="flex gap-3">
          <input type="text" name='city' value={formData.city} onChange={(e) => onchangeHandler(e)} required placeholder='City' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
          <input type="text" name='state' value={formData.state} onChange={(e) => onchangeHandler(e)} required placeholder='State / Province' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
        </div>
        <div className="flex gap-3">
          <input type="text" name='zipcode' value={formData.zipcode} onChange={(e) => onchangeHandler(e)} required placeholder='Zip Code' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
          <input type="text" name='country' value={formData.country} onChange={(e) => onchangeHandler(e)} required placeholder='Country' className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' />
        </div>
        <input type="tel" name="phone" value={formData.phone} onChange={(e) => onchangeHandler(e)} className='border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0' required placeholder='Mobile Number' />
      </div>
      <div className='mt-8'>
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title mainTitle={"Payment"} subHeading={"Methods"} />
        </div>
        <div className="flex gap-3 flex-col lg:flex-row">
          <div onClick={() => setMethod("stripe")} className={`flex items-center gap-3 border-1 p-2 px-3 rounded-xl cursor-pointer ${method === "stripe" ? "border-gray-500" : " border-gray-300"}`}>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "stripe" ? "bg-red-400 border-gray-300" : "border-gray-400"}`}></p>
            <img src={assets.strapi} alt="Strapi Payment Gateway" className='h-5 mx-4' />
          </div>
          <div onClick={() => setMethod("razorpay")} className={`flex items-center gap-3 border-1 p-2 px-3 rounded-xl cursor-pointer ${method === "razorpay" ? "border-gray-500" : " border-gray-300"}`}>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "razorpay" ? "bg-red-400 border-gray-300" : "border-gray-400"}`}></p>
            <img src={assets.razorpaylogo} alt="Razor Pay Payment Gateway" className='h-5 mx-4' />
          </div>
          <div onClick={() => setMethod("cod")} className={`flex items-center gap-3 border-1 p-2 px-3 rounded-xl cursor-pointer ${method === "cod" ? "border-gray-500" : " border-gray-300"}`}>
            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "cod" ? "bg-red-400 border-gray-300" : "border-gray-400"}`}></p>
            <p className="text-gray-600 text-sm font-medium mx-4">Cash On Delivery</p>
          </div>
        </div>
        <div className='w-full text-end mt-8'>
          <button className="cusror-pointer bg-black text-white px-16 py-3 rounded-xl text-sm">Place Order</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder