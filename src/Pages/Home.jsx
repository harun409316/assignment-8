import React from 'react';
import { useLoaderData } from 'react-router';
import Product from './Product';
import ProductCard from '../Components/ProductCard';


const Home = () => {
   const products = useLoaderData()
   console.log(products);
    return (
        <div>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
             {
             products.map(product => (
           <ProductCard key={product.id} product={product}/>
           ))
          }
         </div>
        </div>
    );
};

export default Home;