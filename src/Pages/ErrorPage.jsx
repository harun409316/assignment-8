import React from 'react';
import { useNavigate, useRouteError } from 'react-router';
import imgError from '../assets/error-404.png';
const ErrorPage = () => {
   const error = useRouteError()
   const navigate = useNavigate();


   const handleGoBack = () => {
      navigate(-1);
   }
   return (

   <div>
    
     <div className='justify-center flex flex-col h-screen items-center text-center'>
       <img className='w-80 items-center justify-center' src={imgError} alt="" />
    <p className=' mt-8 text-4xl font-semibold'>Oops, page not found!</p>
    <p className=' text-gray-500'>The pae you are looking for is not available.</p>
    <button onClick={handleGoBack} className="btn btn-primary mt-8 hover:bg-[#4b23b3] transition">Go Back!</button>
     </div>
    
       
 
   
    <p>{error.massage}</p>
   </div>
   )
};

export default ErrorPage;