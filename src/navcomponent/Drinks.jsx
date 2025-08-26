import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from './Header'
import { CartCollection } from '../CartContext'

const Drinks = () => {
    const [drinksJson, setDrinksJson] = useState([])
    const {collections} = useContext(CartCollection)
    const getdrinksdata = async () =>{
        const response = await axios.get('/Products.json')
        setDrinksJson(response.data.drinks)
    }
    useEffect(()=>{
        getdrinksdata()
    },[])
    const hanleclick = async(item) => {
        const ProductName = item.productName;
        const Price = item.price;
        const Imgurl = item.imgurl
        console.log(Imgurl,ProductName,Price)
        await axios.put('https://vickycnk.pythonanywhere.com/supermarket/GetCartProduct/',{
            name:ProductName,
            price:Price,
            url:Imgurl
        })
    }
    const exists_items = collections.map(item=> item.ProductName)
return (
    <div>
        <Header />
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">Soft Drinks</li>
                    </ol>
                </nav>
                <h1 className='com-head py-5'>Soft Drinks</h1>
                <div className="row">
                    <div className="sort-sec col-1">
                        {/* <h5>Filter by</h5>
                        <hr /> */}
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {drinksJson.length} Products
                            </figcaption>
                            {drinksJson.map((item)=>(
                                <div className="col-4 mb-3">
                                    <div className="card h-100">
                                        <div className="card-header all-pro p-0">
                                            <img src={item.imgurl} className="img-fluid" alt={item.productName} />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{item.productName}</h5>
                                            <p className="card-text com-p">₹{item.price}</p>
                                            {exists_items.includes(item.productName)?<div class="alert alert-success cart-alert p-2" role="alert">Item Already Added</div> : <Link to='/Cart' onClick={()=>hanleclick(item)} className="btn btn-dark w-100">Add to Cart</Link>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
  )
}
export default Drinks
