import React from 'react';
import { useRouteError } from 'react-router';

const ErrorPage = () => {
   const error = useRouteError()
   return (

   <div>
    <h1>404 Not found</h1>
    <p>{error.massage}</p>
   </div>
   )
};

export default ErrorPage;