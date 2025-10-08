import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import Product from '../Pages/Product';
import MainLayout from '../Layouts/MainLayout';
import ErrorPage from '../Pages/ErrorPage';
import WishList from '../Pages/WishList';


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
    loader: () => fetch('/product.json'),
  },
  {
    path: "/product",
    Component: Product,
  },
  {
    path: "/wishList",
    Component: WishList,
  },



        ],
    },
    {
        path: '/about',
        Component: ErrorPage,
    },

   
]);

export default router;