import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import OrderPage from './pages/UserOrder'
import Account from './pages/Account'
import Product from './pages/Product'
import ProductDetail from './pages/ProductDetail'
import AddProduct from './pages/ProductAdd'
import AccountDetail from './pages/AccountDetail'
import OrderDetail from './pages/OrderDetail'
import NotFound from './components/NotFound'

function App() {
  const router = createBrowserRouter([
    {
      path:"/dashboard",
      element: <Dashboard/>
    },
    {
      path:"/order",
      element: <OrderPage/>
    },
    {
      path:"/account",
      element: <Account/>
    },
    {
      path:"/product",
      element: <Product/>
    },
    {
      path:"/product/add",
      element: <AddProduct/>
    },
    {
      path:"/product/:id",
      element: <ProductDetail/>
    },
    {
      path:"/account/:id",
      element: <AccountDetail/>
    },
    {
      path:"/order/:id",
      element: <OrderDetail/>
    },
    {
      path:"*",
      element: <NotFound />
    },
  ]);
  

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
