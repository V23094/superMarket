import React, { useContext, useEffect, useState } from 'react'
import { CartCollection } from './CartContext'
import axios from 'axios'
import Header from './navcomponent/Header'
import { Link } from 'react-router'

const Cart = () => {
    const { collections, setCollections } = useContext(CartCollection)
    const [TotalAmount, setTotalAmount] = useState(0)
    const [deliveryfee, setDeliveryFee] = useState(50)
    const [gstAmont, setGSTAmount] = useState(60)
    const getcart = async () => {
        const response = await axios.get('https://vickycnk.pythonanywhere.com//supermarket/CartProducts')
        setCollections(response.data.Product)
    }
    useEffect(()=>{
      const total = collections.reduce((sum, item)=> {
        return sum + (item.Price * (1))
      },0)
      setTotalAmount(total.toFixed(2))
    },[collections])

    useEffect(()=>{      
      getcart()
    },[])
    const deletebtn = async (id) => {
      await axios.delete(`https://vickycnk.pythonanywhere.com/supermarket/DeleteCartProduct/${id}`)
      // setCollections((prevItems) => prevItems.filter(item => item.id !== parseInt(id)));
      getcart();
    }
    const payBtn = () =>{
      alert("This is Demo Section.")
    }
    const updateQuantity = (index, type) => {
    setCollections((prevItems) =>
      prevItems.map((item, i) => {
        if (i === index) {
          const newQuantity = type === 'inc' ? item.Quantity + 1 : Math.max(1, item.Quantity - 1);

          const unitPrice = item.Quantity > 0 ? parseFloat(item.Price) / item.Quantity : 0;

          const updatedPrice = unitPrice * newQuantity;

          return {
            ...item,
            Quantity: newQuantity,
            Price: updatedPrice.toFixed(2),
          };
        }
        return item;
      })
    );
  };


  return (
    <div>
      <Header />
      <div style={{height:"100vh", overflow:"auto"}}>
        <div className="container">
          <nav aria-label="breadcrumb">
              <ol class="breadcrumb py-3 com-bc">
                  <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                  <li class="breadcrumb-item active" aria-current="page">Cart</li>
              </ol>
          </nav>
        <h2 className='mb-4'>Cart Items</h2>
        {collections.length === 0 ? <p>No Items Listed</p>:
        <div>
            <div className="row">
                <div className="col-6 px-3">
                  <div className="del-addr border shadow bg-white p-4">
                    <h4>Add a delivery address</h4>
                    <p>You seem to be in the new location</p>
                    <div className='addr-box p-3'>
                      <button className='btn btn-success'>Add Location</button>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 border bg-white shadow mb-3">
                    {collections.map((item, index)=>(
                    <div className="row cart-items align-items-center">
                      <div className="col-6">
                        <img src={item.ImageUrl} height={"50px"} alt="" />
                        <span>{item.ProductName}</span>
                      </div>
                      <div className="col-2">
                        <span>₹{item.Price}</span>
                      </div>
                      <div className="col-3">
                        <button className='btn text-success' onClick={()=>updateQuantity(index, 'inc')}>+</button><span className='mx-2 text-success'>{item.Quantity}</span><button className='btn' onClick={()=>updateQuantity(index, 'dec')}>-</button>
                      </div>
                      <div className="col-1">
                        <i id={item.id} onClick={(e)=> deletebtn(e.target.id)} className="text-danger del-cart bi bi-trash-fill"></i>
                      </div>                      
                    </div>
                  ))}
                  <div className="bill-details mt-4 mb-1">
                    <h4>Bill Details</h4>
                    <div className="d-flex justify-content-between">
                      <div>
                        <p>Item Total</p>
                        <p>Delivery Fee</p>
                        </div>
                      <div>
                        <p>₹{TotalAmount}</p>
                        <p>₹{deliveryfee}</p>
                      </div>
                    </div>
                    <hr className='my-1' />
                    <div className='d-flex justify-content-between'>
                      <div>
                        <p>GST & Other Charges</p>
                      </div> 
                      <div>
                        <p>₹{gstAmont}.00</p>
                      </div>
                    </div> 
                    <hr />
                    <div className="d-flex justify-content-between pay-sec">
                      <h5>TO PAY</h5>
                      <h5>₹{(parseFloat(TotalAmount) + parseFloat(deliveryfee) + parseFloat(gstAmont)).toFixed(2)}</h5>
                    </div>
                    <button className='btn btn-success rounded-0 mt-3 w-100' onClick={payBtn} style={{fontSize:"14px"}}>PROCEED TO PAY</button>
                  </div>   
                  </div>                                                
                </div>             
              </div>            
            </div>
        }          
      </div>   

      </div>
         
    </div>
  )
}

export default Cart