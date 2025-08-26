import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import axios from 'axios'
import { Link } from 'react-router'
import { CartCollection } from '../CartContext'

const Teaproducts = () => {
    const [teaProductJson, setTeaJson] = useState([])
    const {collections} = useContext(CartCollection)
    const getjson = async () =>{
        const res = await axios.get('/Products.json')
        setTeaJson(res.data.TeaProducts)
    }
    useEffect(()=>{
        getjson()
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
        <Header/>
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">Tea</li>
                    </ol>
                </nav>
                <h1 className='com-head py-5'>Tea</h1>
                <div className="row">
                    <div className="sort-sec col-1">
                        {/* <h5>Filter by</h5>
                        <hr /> */}
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {teaProductJson.length} Products
                            </figcaption>
                            {teaProductJson.map((item)=>(
                                <div className="col-4 mb-3">
                                    <div className="card h-100">
                                        <div className="card-header all-pro p-0">
                                            <img src={item.imgurl} className="img-fluid" alt={item.productName} />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{item.productName}</h5>
                                            <p className="card-text com-p">₹{item.price}</p>
                                            {exists_items.includes(item.productName)?<div class="alert alert-success cart-alert p-2" role="alert">Item Already Added</div> : <Link to='/Cart' onClick={() => hanleclick(item)} className="btn btn-dark w-100">Add to Cart</Link>}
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

export default Teaproducts
