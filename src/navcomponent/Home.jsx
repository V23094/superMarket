import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router';
import Slider from 'react-slick';
import { CartCollection } from '../CartContext';
const images = [
    "./assets/banner_001.png",
    "./assets/banner_002.png",
    "./assets/banner_003.png"
];
// 
const settings = {
  dots: false,
  infinite: true,
  speed: 300,
  autoplay: true,
  autoplaySpeed: 2000,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: true,
  pauseOnHover: true,
  cssEase: "linear",   
};
export default function Home() {
  const {collections} = useContext(CartCollection)
  const [currentIndex, setcurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setcurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        setFade(true);
      }, 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);


//   Get Data from MockApi
    const [totalcarditems, setCardItems] = useState([])
    const getCard = async () => {
        const response = await axios.get(`/Products.json`)
        setCardItems(response.data.BestDeals)
    }
    useEffect(
        ()=>{
            getCard()
        },[]
    )    
    const hanleclick = async(item) => {
        const ProductName = item.itemname;
        const Price = item.price;
        const Imgurl = item.itemimg
        console.log(Imgurl,ProductName,Price)
        await axios.put('https://vickycnk.pythonanywhere.com/supermarket/GetCartProduct/',{
            name:ProductName,
            price:Price,
            url:Imgurl
        })
    }
    const exists_items = collections.map(item => item.ProductName)
  return (
    <div>
        <div className={`pro-banner ${fade ? 'fade-in' : 'fade-out'}`} style={{backgroundImage:`linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent), url(${images[currentIndex]})`}}>
            <div className="container">
                <div className="row">
                    <div className="col-6 banner-con">
                        <h3>Easy, Fresh & Convenient</h3>
                        <h1>Stock Up on Daily Essentials</h1>
                        <h2>Save Big on Your Favorite Brands</h2>
                        <Link to="/all-product" className='btn btn-danger com-btn-clr ban-btn px-3'>Shop Now</Link>
                    </div>
                </div>
            </div> 
        </div>
        <div className='container pro-info py-5'>
            <div className="row">
                <div className="col border-end border-secondary">
                    <div className="row">
                        <div className="col-3">
                            <i className="bi bi-truck text-danger"></i>
                        </div>
                        <div className="col-9">
                            <h4>Free Delivery</h4>
                            <p>To Your Door</p>
                        </div>
                    </div>
                </div>
                <div className="col border-end border-secondary">
                    <div className="row">
                        <div className="col-3">
                            <i className="bi bi-bag text-danger"></i>
                        </div>
                        <div className="col-9">
                            <h4>Local Pickup</h4>
                            <p>Check Out Locations</p>
                        </div>
                    </div>
                </div>
                <div className="col border-end border-secondary">
                    <div className="row">
                        <div className="col-3">
                            <i className="bi bi-headset text-danger"></i>
                        </div>
                        <div className="col-9">
                            <h4>Available for You</h4>
                            <p>Online Support 24/7</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="row">
                        <div className="col-3">
                            <i className="bi bi-telephone-inbound text-danger"></i>                            
                        </div>
                        <div className="col-9">
                            <h4>Order on the Go</h4>
                            <p>Download Our App</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container best-d py-5">
            <h2>Best Deals</h2>            
            <Slider {...settings}>
            {totalcarditems.map((item) => (
                <div key={item.id} className="p-2">
                    <div className="card h-100" style={{maxHeight:"313px"}}>
                        <div className="card-header p-0">
                            <img src={item.itemimg} className="img-fluid" alt={item.itemname} />
                        </div>
                        <div className="card-body">
                            <h5 className="card-title">{item.itemname}</h5>
                            <p className="card-text">₹{item.price}</p>
                            {exists_items.includes(item.itemname)?<div class="alert alert-success cart-alert p-2" role="alert">Item Already Added</div> : <Link onClick={()=>hanleclick(item)} to='/Cart' className="com-btn btn text-white bg-danger w-100">Add to Cart</Link>}
                        </div>
                    </div>
                </div>
            ))}
            </Slider>
            <div className="text-center py-5">
                <Link to="/" className='btn btn-danger com-btn px-3 com-btn-clr'>Shop Best Deals</Link>
            </div>
        </div>
        <div className="container mb-5">
            <div className="row">
                <div className="col-8">
                    <div className="wine-sec">
                        <h4>It's Wine O'Clock!</h4>
                        <h2>Great Deals on</h2>
                        <h1>Selected Wines</h1>
                        <p>I'm a paragraph. Click here to add your own text and edit me. Let your users get to know you.</p>
                        <Link className='btn btn-danger px-4 com-btn' to="/Soft-Products">Shop Now</Link>
                    </div>
                </div>
                <div className="col-4">
                    <div className="clean-sup">
                        <h4>Deal of the Week</h4>
                        <h1>40%<small>OFF</small></h1>
                        <h2>Cleaning Supplies</h2>
                        <Link className='btn btn-danger px-4 com-btn' to='/Cleaning-Suplies'>Shop Now</Link>
                    </div>                    
                </div>
            </div>
        </div>
        <div className="container product-cat py-5">
            <h2 className='mb-5'>Popular Categories</h2>
            <table className='table table-bordered' style={{
                border:"#ccc"
            }}>
                <tbody>
                    <tr>
                        <td className='w-25'>
                            <div className='p-4'>
                                <Link to='/All-Product'>
                                    <img src="../assets/Meat.png" className='img-fluid' alt="Meat-img" />
                                </Link>
                                <Link to='/All-Product'>
                                    <h4 className='text-center'>Meat & Poultry</h4>
                                </Link>                                
                            </div>
                        </td>
                        <td className='w-25'>
                            <div className='p-4'>
                                <Link to='/All-Product'>
                                    <img src="../assets/Backery.png" className='img-fluid' alt="Bakery-img" />
                                </Link>
                                <Link to='/All-Product'>
                                    <h4 className='text-center'>Backery</h4>
                                </Link>                                
                            </div>
                        </td>
                        <td className='w-25'>
                            <div className='p-4'>
                                <Link to='/Soft-Products'>
                                    <img src="../assets/Drinks.png" className='img-fluid' alt="Drinks-img" />
                                </Link>
                                <Link to='/Soft-Products'>
                                    <h4 className='text-center'>Soft Drinks</h4>
                                </Link>                                
                            </div>
                        </td>                        
                        <td className='w-25'>
                            <div className='p-4'>
                                <Link to='/Veg'>
                                    <img src="../assets/Veg.png" className='img-fluid' alt="Veg-img" />
                                </Link>
                                <Link to='/Veg'>
                                    <h4 className='text-center'>Vegetables</h4>
                                </Link>                                
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}
