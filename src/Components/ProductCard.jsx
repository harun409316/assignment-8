import React from 'react';
import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'
import { Link } from 'react-router';

const ProductCard = ({product}) => {
    const {companyName, image,id, ratingAvg, ratings} = product
    
    return (
        <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out ">
          <Link to={`/appDetailse/${id}`}>
            <figure className='h-70 overflow-hidden '>
    <img className=' w-full object-cover  '
      src={image}
      alt="Shoes" />
  </figure>
  <div className="mx-4 my-6">
    <h2 className="card-title">{companyName}</h2>
   <div className="flex justify-between my-6">
        <div className='flex items-center gap-1'>
            <img className='w-4 h-4 ' src={img2} alt="" />
            <span>{ratingAvg}</span>
            </div>
        <div className='flex items-center gap-1'>
            <img className='w-4 h-4 ' src={img1} alt="" />
            <span>{ratings.length}</span>
            </div>
        
    </div>
  </div>
          </Link>

   
</div>
    );
};

export default ProductCard;