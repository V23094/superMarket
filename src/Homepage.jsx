import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Mian from './navcomponent/Mian'
import AllProduct from './navcomponent/AllProduct'
import WineProduct from './navcomponent/WineProduct'
import Meat from './navcomponent/Meat'
import Bakery from './navcomponent/Bakery'
import Drinks from './navcomponent/Drinks'
import Vegetables from './navcomponent/Vegetables'
import CleanSup from './navcomponent/CleanSup'
import HomeandKitchen from './navcomponent/HomeandKitchen'
import Teaproducts from './navcomponent/Teaproducts'
import CoffeeProduct from './navcomponent/CoffeeProduct'
import Login from './Login'
import Cart from './Cart'

import { useState } from 'react';
import { CartCollection } from './CartContext';
import PrivateRoute from './PrivateRoute';
import CreateUser from './CreateUser'

export default function Homepage() {
  const [collections, setCollections] = useState([])

  return (
    <CartCollection.Provider value={{ collections, setCollections }}>
      <Routes>
        <Route path='/' element={<Mian />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Createuser' element={<CreateUser />}></Route>
        <Route path='/Cart' element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path='/All-Product' element={<PrivateRoute><AllProduct /></PrivateRoute>} />
        <Route path='/Wine-Products' element={<PrivateRoute><WineProduct /></PrivateRoute>} />
        <Route path='/Meat-Products' element={<PrivateRoute><Meat /></PrivateRoute>} />
        <Route path='/Bakery-Products' element={<PrivateRoute><Bakery /></PrivateRoute>} />
        <Route path='/Soft-Products' element={<PrivateRoute><Drinks /></PrivateRoute>} />
        <Route path='/Veg' element={<PrivateRoute><Vegetables /></PrivateRoute>} />
        <Route path='/Cleaning-Suplies' element={<PrivateRoute><CleanSup /></PrivateRoute>} />
        <Route path='/HomeandKitchen-products' element={<PrivateRoute><HomeandKitchen /></PrivateRoute>} />
        <Route path='/Tea-Products' element={<PrivateRoute><Teaproducts /></PrivateRoute>} />
        <Route path='/Coffee-Products' element={<PrivateRoute><CoffeeProduct /></PrivateRoute>} />
      </Routes>
    </CartCollection.Provider>
  );
}