import React from 'react';
import imgHome from '../assets/logo.png'

const loadingSpinner = () => {
    return (
          <div className='flex animate-spin'>
            <img src={imgHome} alt="" />
            <h3>Loading...</h3>
        </div>
    );
};

export default loadingSpinner;