import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import Product from '../Pages/Product';
import MainLayout from '../Layouts/MainLayout';
import ErrorPage from '../Pages/ErrorPage';
import WishList from '../Pages/WishList';
import Banner from '../Pages/Banner';
import AllApps from '../Pages/AllApps';
import Installation from '../Pages/Installation';
import AppDetailse from '../Pages/AppDetailse';



const router = createBrowserRouter([
    {
        path: '/',
        
        Component: MainLayout,
        errorElement: <ErrorPage/>,
        hydrateFallbackElement: <p>loading...</p>,
        children:[
             {
    index: true,
    Component: Home,
   
  },
  {
    path: "/product",
    Component: Product,
  },
  {
    path: "/wishList",
    Component: WishList,
  },
 
  {
    path: "/allApp",
    Component: AllApps,
   
  },
  {
    path: "/installation",
    Component: Installation,
    
  },
  {
    path: "/appDetailse/:id",
    Component: AppDetailse,
    
  },



        ],
    },
    

   
]);

export default router;