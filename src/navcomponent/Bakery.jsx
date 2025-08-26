import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from './Header'
import axios from 'axios'

const Bakery = () => {
    const [bakeryJson, setbakeryJson] = useState([])
    console.log(bakeryJson.length)
    const getbekerhydata = async () => {
        const response = await axios.get("/Products.json")
        setbakeryJson(response.data.bakery)
    }
    useEffect(()=>{
        getbekerhydata()
    },[])
  return (
    <div>
        <Header />
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">Bakery</li>
                    </ol>
                </nav>
                <h1 className='com-head py-5'>Bakery</h1>
                <div className="row">
                    <div className="sort-sec col-1">
                        {/* <h5>Filter by</h5>
                        <hr /> */}
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {bakeryJson.length} Products
                            </figcaption>
                            {bakeryJson.map((item)=>(
                                <div className="col-4 mb-3">
                                    <div className="card h-100">
                                        <div className="card-header all-pro p-0">
                                            <img src={item.imgurl} className="img-fluid" alt={item.productName} />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{item.productName}</h5>
                                            <p className="card-text com-p">{item.price}</p>
                                            <button className="btn btn-dark w-100">Add to Cart</button>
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

export default Bakery