import React, { useState } from 'react';
import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'

import imglike from '../assets/icon-review.png'

import {  Link, useNavigate, useParams } from 'react-router';
import useProducts from '../hooks/useProduct';
import { toast } from 'react-toastify';
import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import LoadingSpin from '../Components/LoadingSpin';



const AppDetailse = () => {
    
    const {id} = useParams()
    const navigate = useNavigate();
    const {products, loading} = useProducts()
    const product = products.find(p => String(p.id) === id)

    const [isInstalled, setIsInstalled] = useState(false);

    //   if (!product) {
    //     return <p className="text-center text-xl mt-10">Product not found!</p>;
    // }
    if (loading){ 
      return <div> <LoadingSpin/> </div>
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
        const existingList = JSON.parse(localStorage.getItem('installation'))
        let updatedList = []
        if(existingList){
            const isDuplicate = existingList.some(p => p.id === product.id)
            if(isDuplicate) return toast('Already installation');
           updatedList = [...existingList, product]
        }
        else{
            updatedList.push(product)
        }
        localStorage.setItem("installation", JSON.stringify(updatedList))

       
    };

   
    return (
  <div>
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



{/* Chart here  */}
<div className='space-y-6'>
<h3 className='text-3xl font-semibold my-10 text-center'>Ratings summery</h3>
<div className='bg-base-100 border rounded-xl p-4 h-80'>
    <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          layout="vertical"
          width={500}
          height={400}
          data={[...product.ratings].reverse()}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis type="number" dataKey="count" />
          <YAxis dataKey="name" type="category" />
          <Tooltip />
          <Legend />
          {/* <Area dataKey="amt" fill="#8884d8" stroke="#8884d8" /> */}
          <Bar dataKey="count" barSize={20} fill="#413ea0" />
          <Line dataKey="count" stroke="#ff7300" />
        </ComposedChart>
      </ResponsiveContainer>
   


</div>
</div>

  </div>

    );
};

export default AppDetailse;