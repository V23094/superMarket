import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { CartCollection } from '../CartContext'


const AllProduct = () => {
    const [allproduct, setAllProduct] = useState([])
    const {collections, setCollections} = useContext(CartCollection)
    const getproduct = async () => {
        const response = await axios.get('/Products.json')
        setAllProduct(response.data.AllProducts)
    }
    useEffect(
        ()=>{
            getproduct()
        },[]
    )
    const handleClick = async(item) => {
        const ProductName = item.ProductName;
        const Price = item.Price;
        const Imgurl = item.imgurl
        console.log(Imgurl,ProductName,Price)
        await axios.put('https://vickycnk.pythonanywhere.com/supermarket/GetCartProduct/',{
            name:ProductName,
            price:Price,
            url:Imgurl
        })
    };

    const exists_items = collections.map(item=> item.ProductName)    

  return (
    <div className='all-product'>
        <Header />
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">All Product</li>
                    </ol>
                </nav>
                
                <h1 className='com-head py-5'>All Products</h1>
                <div className="row">
                    <div className="sort-sec col-1">
                        {/* <h5>Filter by</h5>
                        <hr /> */}
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {allproduct.length} Products
                            </figcaption>
                            
                            {allproduct.map((item)=>(
                                <div className="col-4 mb-3">
                                    <div className="card h-100">
                                        <div className="card-header all-pro p-0">
                                            <img src={item.imgurl} className="img-fluid" alt={item.ProductName} />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{item.ProductName}</h5>
                                            <p className="card-text com-p">{item.Price}</p>
                                            {exists_items.includes(item.ProductName)?<div class="alert alert-success cart-alert p-2" role="alert">Item Already Added</div> : <Link to='/Cart' className="btn btn-dark w-100" onClick={()=>handleClick(item)}>Add to Cart</Link>
                                            }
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

export default AllProduct
