import React, { useState } from 'react';
import img1 from '../assets/icon-ratings.png'
import img2 from '../assets/icon-downloads.png'

import imglike from '../assets/icon-review.png'

import {  useNavigate, useParams } from 'react-router';
import useProducts from '../hooks/useProduct';
import { toast } from 'react-toastify';
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import LoadingSpin from '../Components/LoadingSpin';



const AppDetailse = () => {
    
    const {id} = useParams()
    const navigate = useNavigate();
    const {products, loading} = useProducts()
    const product = products.find(p => String(p.id) === id)

    const [isInstalled, setIsInstalled] = useState(false);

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
      alt="image" />
  </figure>
  <div className="card-body  ">
    <h2 className="card-title ">{title}</h2>
    <p className=''>Downloaded By {companyName}</p>
             <div className='grid grid-cols-3 my-5 justify-between   '>
                            <div className='pr-10'>
                                 <p>Total Downloads</p>
                                <div className=''>
                                    <img  src={img2} alt="" />
                   <p className='text-xl md:text-3xl font-bold'>29.6M</p>

                                </div>
                                <p>21% More than Last Month</p>
                            </div>
                            <div className='pr-10'>
                                <p>Total Reviews</p>
                                 <div className=' '>
                                    <img src={img1} alt="" />                                 
                                     <p className='text-xl md:text-3xl font-bold'>906K</p>
                                </div>
                                <p>46% more than last month</p>
                            </div>
                            <div>
                                <p>Active Apps</p>
                                 <div className='   '>
                                    <img className=' w-[40px]' src={imglike} alt="" />
                                  <p className='text-xl md:text-3xl font-bold'>{reviews}</p>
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
          {/* description section  */}
          <div className='my-8 '>
            <h1 className='text-3xl font-semibold '>Description</h1>
            <p className='my-8 text-[#627382] '>This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest.</p>
            <p className='my-8 text-[#627382]'>A unique feature of this app is the integration of task lists with timers. You can assign each task to a specific Pomodoro session, making your schedule more structured. The built-in analytics show not only how much time you’ve worked but also which tasks consumed the most energy. This allows you to reflect on your efficiency and adjust your workflow accordingly. The app also includes optional background sounds such as white noise, nature sounds, or instrumental music to create a distraction-free atmosphere.</p>
            <p className='my-8 text-[#627382]' >For people who struggle with procrastination, the app provides motivational streaks and achievements. Completing multiple Pomodoro sessions unlocks milestones, giving a sense of accomplishment. This gamified approach makes focusing more engaging and less like a chore. Whether you’re studying for exams, coding, writing, or handling office work, the app adapts to your routine. By combining focus tracking, task management, and motivational tools, this Pomodoro app ensures that you not only work harder but also smarter. It is a personal trainer for your brain, keeping you disciplined, refreshed, and productive throughout the day.</p>

          </div>

  </div>

    );
};

export default AppDetailse;