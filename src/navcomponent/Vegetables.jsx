import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from './Header'
import { CartCollection } from '../CartContext'

const Vegetables = () => {
    const[vegJson, setVegJson] = useState([])
    const{collections}=useContext(CartCollection)
    const getVegDtat = async ()=>{
        const response = await axios.get('/Products.json')
        setVegJson(response.data.veg)
    }
    useEffect(()=>{
        getVegDtat()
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
    const [priceFilter, setPriceFilter] = useState("all");
    const filteredVegJson = vegJson.filter((item) => {
        if (priceFilter === "all") return true;
        if (priceFilter === "lt20") return item.price < 5;
        if (priceFilter === "btw20and40") return item.price >= 5 && item.price <= 4;
        if (priceFilter === "gt40") return item.price > 5;
    });
  return (
    <div>
        <Header />
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">Vegetables</li>
                    </ol>
                </nav>
                <h1 className='com-head py-5'>Vegetables</h1>
                <div className="row">
                    <div className="sort-sec col-1">
                        {/* <h5>Filter by</h5>
                        <hr />
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="price" value="all" 
                                checked={priceFilter === "all"} 
                                onChange={(e) => setPriceFilter(e.target.value)} />
                            <label className="form-check-label">All Prices</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="price" value="lt20"
                                checked={priceFilter === "lt20"} 
                                onChange={(e) => setPriceFilter(e.target.value)} />
                            <label className="form-check-label">Less than ₹20</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="price" value="btw20and40"
                                checked={priceFilter === "btw20and40"} 
                                onChange={(e) => setPriceFilter(e.target.value)} />
                            <label className="form-check-label">₹20 - ₹40</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="price" value="gt40"
                                checked={priceFilter === "gt40"} 
                                onChange={(e) => setPriceFilter(e.target.value)} />
                            <label className="form-check-label">More than ₹40</label>
                        </div> */}
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {vegJson.length} Products
                            </figcaption>
                            {filteredVegJson.map((item)=>(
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

export default Vegetables
