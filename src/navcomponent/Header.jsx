import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CartCollection } from '../CartContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Header = () => {
    const { setIsLoggedIn } = useAuth();
    const navigate = useNavigate();

    const [dropdownmenu, setdropdownmenu] = useState(false);    
  const [showBeverageDropdown, setShowBeverageDropdown] = useState(false);
  const [showhousholddropdown, setHousholddropdown] = useState(false);  
  const {collections, setCollections} = useContext(CartCollection)
  const getcart = async () => {
        const response = await axios.get('https://vickycnk.pythonanywhere.com/supermarket/CartProducts')
        setCollections(response.data.Product)
    }
    const cartLength =() =>{
        return collections.length
    } 

    useEffect(()=>{
        getcart()
        cartLength()
    },[])

    const logo = () =>{
        alert()
    }
    const handleLogout = () => {
        setIsLoggedIn(false);
        navigate('/Login');
    };
return (
  <div>
        <header>
            <nav className="navbar navbar-light py-4 shadow" style={{ backgroundColor: "#eb1414" }}>
                <div className="container pro-header">
                    <Link onClick={logo} className="navbar-brand pro-brand">Clovers.</Link>
                    <ul className="navbar-nav flex-row align-items-center pro-links">
                    <li className="nav-item px-4">
                    <Link className="nav-link" to="/">Deals</Link>
                    </li>

                    {/* Dropdown - Apply mouse events to the entire <li> */}
                    <li
                    className="nav-item px-4 dropdown"
                    onMouseEnter={() => setdropdownmenu(true)}
                    onMouseLeave={() => setdropdownmenu(false)}
                    >
                    <Link className="nav-link" to="#">Food</Link>

                    {dropdownmenu && (
                        <ul className="dropdown-menu show shadow" style={{ position: 'absolute' }}>
                            <li><Link className="dropdown-item" to="/Veg">Vegetables</Link></li>
                        </ul>
                    )}
                    </li>
                    <li class="nav-item px-4 dropdown"
                    onMouseEnter={() => setShowBeverageDropdown(true)}
                    onMouseLeave={() => setShowBeverageDropdown(false)}
                    >
                        <Link class="nav-link" href="#">Beverages</Link>
                        {showBeverageDropdown && (
                        <ul className="dropdown-menu show shadow" style={{ position: 'absolute' }}>
                            <li><Link className="dropdown-item" to="/Tea-Products">Tea</Link></li>
                            <li><Link className="dropdown-item" to="/Soft-Products">Soft Drinks</Link></li>                            
                        </ul>
                    )}
                    </li>
                    <li class="nav-item px-4"
                    onMouseEnter={() => setHousholddropdown(true)}
                    onMouseLeave={() => setHousholddropdown(false)}
                    >
                        <Link class="nav-link" href="#">Household</Link>
                        {showhousholddropdown && (
                        <ul className="dropdown-menu show shadow" style={{ position: 'absolute' }}>
                            <li><Link className="dropdown-item" to="/Cleaning-Suplies">Clean Suplies</Link></li>
                        </ul>
                        )}
                    </li>
                    <li class="nav-itsxem px-4 dropdown">
                        <Link class="nav-link" to="/">
                        My Orders
                        </Link>
                    </li>
                    </ul>
                    <ul class="navbar-nav flex-row align-items-center pro-links">
                        {/* <li class="nav-item px-2">
                            <Link class="nav-link" aria-current="page" to="">
                                <i className="bi bi-geo-alt-fill"></i>
                            </Link>
                        </li>
                        <li class="nav-item px-2">
                            <Link class="nav-link" aria-current="page" to="">
                                <i className="bi bi-heart-fill"></i>
                            </Link>
                        </li> */}
                        <li class="nav-item px-2">
                            <Link class="nav-link position-relative" aria-current="page" to="/Cart">
                                <i className="bi bi-cart"></i>
                                <span class="position-absolute start-100 translate-middle badge rounded-pill bg-dark">{collections.length}
                                </span>
                            </Link>
                        </li>
                        <li class="nav-item" onClick={handleLogout}>                            
                            <button className='btn text-white'><i class="bi bi-box-arrow-in-right"></i> Logout</button>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    </div>
  )
}

export default Header
