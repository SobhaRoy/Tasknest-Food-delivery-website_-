import React from 'react';
import appoinment from '../assets/bookappoinment.png';
import sidearrow from '../assets/sidearrow.png';
import avatar from '../assets/avatars.png';

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-blue-500 text-white rounded-lg px-6 md:px-10 lg:px-20'>
      
      {/* ------ Left Side (Text Content) ------ */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 md:py-[10vw]'>
        <p className='text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </p>

        <div className="flex items-center gap-3">
          <img src={avatar} alt="user avatars" className="w-12 h-12 rounded-full" />
          <p className="text-lg">
            Simply browse through our extensive list of trusted doctors, <br /> 
            and schedule your appointment hassle-free.
          </p>
        </div>

        <a 
          href="#speciality" 
          className="flex items-center gap-2 bg-white text-blue-500 px-4 py-2 rounded-lg font-semibold hover:bg-blue-200 transition"
        >
          Book Appointment 
          <img src={sidearrow} alt="side arrow" className="w-4" />
        </a>
      </div>

      {/* ------ Right Side (Image) ------ */}
      <div className='md:w-1/2 pl-[37rem] relative '>
        <img className='w-full md:absolute bottom-0 h-auto rounded-lg' 
          src={appoinment} 
          alt="Book an appointment" 
        />
      </div>
    </div>
  );
};

export default Header


