import React from 'react';
import image1 from '../assets/demo-app (2).webp'
const Installation = () => {
           

    return (
        <div>
           <div className=' text-center my-10'>
             <h2 className='text-3xl font-semibold'>Your Installed Apps</h2>
            <p>Explore All Trending Apps on the Market developed by us</p>
           </div>
           <div>
            <div>
                <img src={image1} alt="" />
                <div>
                    <h2>tilte name</h2>
                    <div>

                    </div>
                </div>
            </div>
           </div>
        </div>
    );
};

export default Installation;