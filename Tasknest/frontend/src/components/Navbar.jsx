import React, { useState } from 'react'
import logo from '../assets/logo1.avif';
import profile from '../assets/profile_pht.jpg';
import dropdown from '../assets/dropdown.png';
import { NavLink, useNavigate } from 'react-router-dom'



const Navbar = () => {

const navigate =useNavigate();

const [showMenu, setShowMenu] =useState(false)
const [token,setToken] = useState(true)
  return (
    <nav className="flex items-center justify-between px-10 py-4 border-b border-gray-400">
      {/* Logo */}
      <div className="flex items-center">
        <img onClick={()=>navigate('/')} className="w-12 mr-2" src={logo} alt="Logo" />
        <span className="text-xl font-bold">TaskNest - "Your trusted home service"</span>
      </div>

      {/* Navigation Links */}
      <ul className="flex space-x-8 text-sm font-medium">
        <NavLink to="/" className="hover:text-blue-500">
          Home
        </NavLink>
        <NavLink to="/doctors" className="hover:text-blue-500">
          ALL DOCTORS
        </NavLink>
        <NavLink to="/about" className="hover:text-blue-500">
          ABOUT
        </NavLink>
        <NavLink to="/contact" className="hover:text-blue-500">
          CONTACT
        </NavLink>
      </ul>

      {/* Create Account Button */}
      <div className='flex items-center gap-4'>
        {
          token 
          ? <div className='flex items-center gap-2 cursor-pointer group relative p-2 rounded-lg hover:bg-gray-100 transition-all duration-300'>
          <img className='w-12 h-12 rounded-full border-2 border-gray-300 shadow-sm group-hover:border-gray-500 transition-all' src={profile} alt='Profile' />
          <img className='w-5 transition-transform duration-300 group-hover:rotate-180' src={dropdown} alt='Dropdown' />
          <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
            <p onClick={()=>navigate('my-profile')} className='hover:text-black cursor-pointer'>My profile</p>
            <p onClick={()=>navigate('/my-appointments')}  className='hover:text-black cursor-pointer'>My Appointment</p>
            <p onClick={()=>setToken(false)}  className='hover:text-black cursor-pointer'>Logout</p>
          </div>
          </div>
        </div>
          :
          <button onClick={()=>navigate}  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Create account</button>
        }
      
      </div>
    </nav>
  );
};

export default Navbar;

