import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className=" flex-col sm:grid md:grid-cols-[2fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">

        {/*----Left Section -----*/}
        <div>
           <img className='mb-5 w-40'  src={assets.logo} alt=""/>
           <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione sint, odio itaque at veniam quas nisi eaque numquam aliquid officia iusto rerum laboriosam incidunt nostrum hic tempora? Perferendis, rem dolor.</p> 
        </div>
          {/*----Center Section -----*/}
          <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'> 
                <li>Home</li>
                <li>About us</li>
                <li>Contact Us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
              {/*----Right Section -----*/}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul  className='flex flex-col gap-2 text-gray-600'>
                <li>+91 7679625154</li>
                <li>roy688482@gmail.com</li>
            </ul>
        </div>
      </div>
      {/* -------Copyright Text---------*/}
      <div>
        <hr/>
        <p className='py-5 text-sm  text-center'>copyright 2024@ prescripo - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
