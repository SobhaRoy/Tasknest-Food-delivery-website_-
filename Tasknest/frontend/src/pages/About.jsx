import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xlpt-10 text-gray-500">
        <p>
          ABOUT <span className="text-gray-700 font-medium">US</span>
        </p>
      </div>

      <div className="my-10  flex md:flex-row gap-12">
        <img
          className="w-full ml-11  md:max-w-[360px]"
          src={assets.about_image}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-base">
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea,
            possimus facere nostrum in voluptate rerum tempore hic atque iure.
            Hic aperiam accusantium repellat ratione in earum, quos consequatur
            nesciunt cum.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
            voluptatem dolor magnam vitae, sed facere est placeat animi? Officia
            commodi consequuntur explicabo enim tenetur magni quos dicta autem
            nisi laboriosam.
          </p>
          <b className="text-gray-800">Our Vision</b>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi quod
            fuga natus ipsa inventore porro, laborum, magnam rerum, nulla
            quisquam libero praesentium quasi? Accusantium, odio dolor incidunt
            nemo laboriosam magni.
          </p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold">CHOOSE US</span>
        </p>
      </div>
      <div className="flex  md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>EFFICIENCY:</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore culpa et hic nesciunt illum dolores cumque consectetur, sapiente omnis soluta nihil amet laudantium? Molestias ex harum unde repudiandae cumque reprehenderit?</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>CONVENIENCE</b>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea accusamus praesentium amet, deserunt nobis quas repellat. Dicta eos aliquam deleniti. Eaque, nemo atque fugiat perspiciatis aspernatur assumenda aperiam dolorem voluptatum?</p>
          </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>PERSONALIZATION</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem officiis molestiae beatae accusantium vitae tenetur sapiente eos aliquam omnis odio quod accusamus qui aspernatur, maxime et aut itaque rerum praesentium!</p>
        </div>
      </div>
    </div>
  );
};

export default About;
