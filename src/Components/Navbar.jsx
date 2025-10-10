import React from 'react';
import imgHome from '../assets/logo.png'
import {  NavLink } from 'react-router';

const Navbar = () => {
  const navLinkClass = ({isActive}) =>{
   return isActive ? "border-b-2 border-red-500 font semibold"
    : "hover:border-b-2 border-[#632ee3] transition-all";
  }
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <NavLink to="/"className={navLinkClass}>Home</NavLink>
        </li>
       
       <li>
         <NavLink to="/allApp"className={navLinkClass}>App</NavLink>
       </li>
        <li>
          <NavLink to="/installation"className={navLinkClass}>Installation</NavLink>
        </li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">
        <img className='w-[40px] h-[40px]' src={imgHome} alt="" />
        <span className='text-3xl text-[#632ee3] font-semibold'>HERO.IO</span>
    </a>

  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal text-2xl gap-6 px-1">
     <li>
          <NavLink to="/"className={navLinkClass}>Home</NavLink>
        </li>
       
       <li>
         <NavLink to="/allApp"className={navLinkClass}>App</NavLink>
       </li>
        <li>
          <NavLink to="/installation"className={navLinkClass}>Installation</NavLink>
        </li>
    </ul>
  </div>
  <div className="navbar-end">
    <a href='https://github.com/harun409316/assignment-8' className="btn btn-primary">Contribute</a>
  </div>
</div>
    );
};

export default Navbar;