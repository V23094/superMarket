import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from './Header'

const Meat = () => {
    const [meatJson, setMeatJson] = useState([])
    const getjson = async ()=>{
        const response = await axios.get('/products.json')
        setMeatJson(response.data.meat)
    }
    useEffect(()=>{
        getjson()
    },[])
  return (
    <div>
        <Header />
        <main>
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb py-3 com-bc">
                        <li class="breadcrumb-item"><Link to='/'>Home</Link></li>
                        <li class="breadcrumb-item active" aria-current="page">Meat & Poultry</li>
                    </ol>
                </nav>
                <h1 className='com-head py-5'>Meat & Poultry</h1>
                <div className="row">
                    <div className="sort-sec col-2">
                        <h5>Filter by</h5>
                        <hr />
                    </div>
                    <div className="col-10">
                        <div className="row">
                            <figcaption class="figure-caption">
                                {meatJson.length} Products
                            </figcaption>
                            {meatJson.map((item)=>(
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

export default Meat
