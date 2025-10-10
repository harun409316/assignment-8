import React from 'react';
import imgHome from '../assets/logo.png'

const LoadingSpin = () => {
    return (
       
             <div className='flex flex-col animate-spin text-center items-center justify-center'>
            <img className=' w-[20px]' src={imgHome} alt="" />
            <h3>Loading...</h3>
        </div>
        
    );
}

export default LoadingSpin;