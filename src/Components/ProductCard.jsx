import React from 'react';

const ProductCard = ({product}) => {
    const {companyName, image, ratingAvg, ratings} = product
    console.log(product);
    return (
        <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out ">
  <figure className='h-70 overflow-hidden '>
    <img className=' w-full object-cover  '
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{companyName}</h2>
    <div className="flex justify-between">
        <p>{ratingAvg}</p>
        <p>{ratings.length}</p>
    </div>
  </div>
</div>
    );
};

export default ProductCard;