import React, {  } from 'react';
import {  NavLink  } from 'react-router';

import ProductCard from '../Components/ProductCard';
import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'
import imgPlay from '../assets/google-playstore.svg'
import imgApp from '../assets/app-store.svg'
import imgBanner from '../assets/hero.png'
import LoadingSpinner from '../Components/loadingSpinner';

import useProducts from '../hooks/useProduct';





const Home = () => {
   
   const {products, loading, error } = useProducts()
  if(loading){
    return(
        <div className='flex justify-center items-center h-screen'>
            <LoadingSpinner/>

        </div>
    )
  }
  if(error){
    return <p className='text-center text-red-500 mt-10'>Failed to load apps!</p>
  }
   const limitedProducts = products.slice(0,8);
   
  
    return (
        
        <div>
            
            <div>
          <div className='bg-[#D2D2D2] '>
            <div>
                 <h3 className='font-bold text-[72px] mt-8 text-center'>We Build <br></br> <span className='text-[#632EE3]'>Productive</span> Apps</h3>
            <p className='text-[#627382] my-8 mx-6 md:mx-8 lg:mx-10 text-center'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
       
            </div>
            <div className='flex gap-4 items-center justify-center mb-10'>
             
                    
                    <a href='https://play.google.com/store/games?hl=en&pli=1' className="btn btn-soft"><span><img className=' w-[30px]' src={imgPlay} alt="" /></span>Google Play</a>
              
                <a href='https://www.apple.com/app-store/' className="btn btn-soft btn-primary"><span><img className=' w-[30px]' src={imgApp} alt="" /></span>App Store</a>
            </div>
            <div className=' flex justify-center items-center'>
                <img className=' '  src={imgBanner} alt="" />
            </div>

          
        </div>
          <div className='text-center  text-white my-10 py-10 bg-linear-to-t from-[#9f62f2] to-[#632ee3]'>
                <h3 className=' text-5xl mb-8 font-semibold'>Trusted By Milions, Buit for You</h3>
                <div className='grid grid-cols-3  '>
                    <div>
                         <p>Total Downloads</p>
                        <div className='flex gap-8 justify-center items-center '>
                        <p className=' text-6xl font-bold'>29.6M</p>
                            <img src={img2} alt="" />
                        </div>
                        <p>21% More than Last Month</p>
                    </div>
                    <div>
                        <p>Total Reviews</p>
                         <div className='flex gap-8 justify-center items-center '>
                         <p className=' text-6xl font-bold'>906K</p>
                            <img src={img1} alt="" />
                        </div>
                        <p>46% more than last month</p>
                    </div>
                    <div>
                        <p>Active Apps</p>
                         <div className='flex gap-8 justify-center items-center '>
                          <p className=' text-6xl font-bold'>132+</p>
                            <img className=' w-[40px]' src={imgPlay} alt="" />

                        </div>
                       
                        <p>31 more will Launch</p>
                    </div>
                </div>
            </div>
            <div className='my-10  text-center'>
                <h3 className=' text-4xl pb-4'>Trending Apps</h3>
                <p>Explore All Trending Apps on the Market developed by us</p>
            </div>
      </div>
           
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
             {
             limitedProducts.map(product => (
           <ProductCard key={product.id} product={product}/>
           ))
          }
         </div>
          <div className=' flex justify-center items-center my-10 '>
          <NavLink to='/allApp' className="btn btn-primary px-6 ">Show All</NavLink>
          </div>
        </div>
    );
};

export default Home;