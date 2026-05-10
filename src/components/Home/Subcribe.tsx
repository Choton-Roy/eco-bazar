import React from 'react';
import { FaInstagram, FaPinterestP } from "react-icons/fa";
import { BiLogoFacebook } from "react-icons/bi";
import { FaTwitter } from "react-icons/fa6";

const socialLinks = [
  { Icon: BiLogoFacebook, label: "Facebook" },
  { Icon: FaPinterestP, label: "Pinterest" },
  { Icon: FaTwitter, label: "Twitter" },
  { Icon: FaInstagram, label: "Instagram" },
];

const Subscribe = () => {
  return (
    <div className='px-3 sm:px-[100px] md:px-[100px] xl:px-[100px] py-10 bg-[#00B207] font-poppins'>
      <div className='flex flex-col xl:flex-row items-center justify-between gap-8'>
        <div className='text-center xl:text-left w-full xl:w-auto'>
          <h1 className='text-[22px] xl:text-[26px] leading-9 font-bold text-white'>
            Subscribe to our Newsletter
          </h1>
          <p className='text-[13px] xl:text-[14px] leading-5 font-normal mt-1 text-green-100'>
            Get weekly updates on fresh arrivals, exclusive deals & seasonal offers.
          </p>
        </div>

        <div className='flex flex-col xl:flex-row items-center gap-4 w-full xl:w-auto'>
          <div className='flex items-center h-12 bg-white rounded-full overflow-hidden shadow-md w-full xl:w-[380px]'>
            <input
              type="email"
              placeholder='Enter your email address'
              className='outline-none px-5 text-gray-600 text-[14px] flex-1 bg-transparent'
            />
            <button className='text-white text-[14px] font-semibold bg-green-800 hover:bg-green-900 transition-colors py-3 px-6 rounded-full whitespace-nowrap'>
              Subscribe
            </button>
          </div>

          <div className='flex items-center gap-2'>
            {socialLinks.map(({ Icon, label }, index) => (
              <button
                key={index}
                aria-label={label}
                className='flex items-center justify-center bg-white/20 rounded-full p-2.5 transition-all duration-300 group hover:bg-white'
              >
                <Icon className='text-[18px] text-white group-hover:text-[#00B207] transition-colors' />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;