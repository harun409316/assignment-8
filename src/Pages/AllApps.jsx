import React, { useState } from 'react';
import Product from './Product';

import ProductCard from '../Components/ProductCard';
import AllAppCard from './AppDetailse';
import useProducts from '../hooks/useProduct';

const AllApps = () => {
   
    const {products} = useProducts()
     const [search, setSearch] = useState('')
     const term = search.trim().toLocaleLowerCase()
    const searchApps = term? products.filter(app => app.companyName.toLocaleLowerCase().includes(term)): products;
    console.log(searchApps);
  
    return (
               <div>
                <div className=' items-center text-center mb-10 '>
                    <h2 className='text-3xl font-bold'>Our All Applications</h2>
                    <p className='#627382'>Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>
                <div className=' flex justify-between'>
                    <h2 className='font-semibold text-2xl my-5'> ({searchApps.length}) Apps Found</h2>
                    <div>
                        <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>

  <input value={search} onChange={e => setSearch(e.target.value)} type="search" required placeholder="Search Apps" />
</label>
                    </div>

                </div>
                {
                    searchApps.length > 0 ? (
                           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
             {
             searchApps.map(product => (
           <ProductCard key={product.id} product={product} />
           ))
          }
         </div>
                 ) : ( <p className="text-center text-gray-500 mt-10 text-xl">No Apps found.</p>)
                }
      

        </div>
    );
};

export default AllApps;