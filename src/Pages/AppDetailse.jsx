import React, { useState } from 'react';
import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'

import imglike from '../assets/icon-review.png'

import { Link, useNavigate, useParams } from 'react-router';
import useProducts from '../hooks/useProduct';
import { toast } from 'react-toastify';

const AppDetailse = () => {
    
    const {id} = useParams()
    const navigate = useNavigate();
    const {products, loading, error} = useProducts()
    const product = products.find(p => String(p.id) === id)

    const [isInstalled, setIsInstalled] = useState(false);

      if (!product) {
        return <p className="text-center text-xl mt-10">Product not found!</p>;
    }
    const {companyName, image,title, size, reviews} = product || {}
    // handler button  
    const handleInsTall = () => {
        if(!isInstalled){
             setIsInstalled(true);
        toast('Installation successfull');
        setTimeout(() =>{
            navigate('/installation');

        }, 1000);
        }
       
    };
     
    return (
       <div className="card card-side bg-base-100 justify-center items-center  shadow-sm">
  <figure>
    <img className=' p-3'
      src={image}
      alt="Movie" />
  </figure>
  <div className="card-body  ">
    <h2 className="card-title ">{title}</h2>
    <p className=''>Downloaded By {companyName}</p>
             <div className='grid grid-cols-3 my-5 justify-between   '>
                            <div className='pr-10'>
                                 <p>Total Downloads</p>
                                <div className=''>
                                    <img  src={img2} alt="" />
                   <p className=' text-3xl font-bold'>29.6M</p>

                                </div>
                                <p>21% More than Last Month</p>
                            </div>
                            <div className='pr-10'>
                                <p>Total Reviews</p>
                                 <div className=' '>
                                    <img src={img1} alt="" />                                 
                                     <p className=' text-3xl font-bold'>906K</p>

                                </div>
                                <p>46% more than last month</p>
                            </div>
                            <div>
                                <p>Active Apps</p>
                                 <div className='   '>
                                    <img className=' w-[40px]' src={imglike} alt="" />

                                  <p className=' text-3xl font-bold'>{reviews}</p>
        
                                </div>
                               
                                <p>31 more will Launch</p>
                            </div>
                        </div>
   
    <div className='text-center mt-5'>
        <button onClick={handleInsTall}
        disabled={isInstalled}
        className={'btn btn-primary px-10 font-semibold '}> {isInstalled?  'Installed' : 'Install'} <span>({size} M</span>) </button>
    </div>
  </div>
</div>
    );
};

export default AppDetailse;