import React from 'react'
import Button from './Button'
import { BsMoonStars } from "react-icons/bs";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun } from "react-icons/fi";
import { TbPasswordFingerprint } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";

const Navbar = (props) => {
  return (
    <div className={`fixed z-10 shadow-lg  w-full py-4 min-[1000px]:px-28 sm:px-12 px-6 ${props.mode ? 'bg-slate-900' : 'bg-white'}`}>
      <nav className='flex justify-between items-center transition-all'>
        <div className='flex items-center gap-1'>
          <TbPasswordFingerprint className='w-10 h-10 text-[#16a34a]' />
          <span className='text-lg sm:text-2xl font-bold'><span className='text-[#16a34a]'>&lt;</span><span className={`${props.mode ? 'text-white' : 'text-black'}`}>Pass</span><span className='text-[#16a34a]'>Keep/&gt;</span></span>
        </div>
        <ul className={`min-[900px]:flex gap-6 hidden ${props.mode ? 'text-white' : 'text-black'}`}>
          <li className='cursor-pointer'>About</li>
          <li className='cursor-pointer'>Passwords</li>
          <li className='cursor-pointer'>Services</li>
          <li className='cursor-pointer'>Pricing</li>
          <li className='cursor-pointer'>Contact</li>
        </ul>
        <div className="modeABtn flex gap-2 items-center">
          <BsMoonStars className={`hover:cursor-pointer w-5 h-5 m-4 hover:text-[#16a34a] transition-all ${props.mode && 'hidden'}`} onClick={props.onClick} />
          <FiSun className={`text-white hover:cursor-pointer w-5 h-5 m-4 hover:text-[#16a34a] transition-all ${!props.mode && 'hidden'}`} onClick={props.onClick} />


          <Button icon={
            <lord-icon
              src="https://cdn.lordicon.com/jjxzcivr.json"
              trigger="hover"
              stroke="bold"
              colors="primary:white,secondary:white"
              className="w-9 h-9">
            </lord-icon>
          } text="Github" />
          <RxHamburgerMenu className={`w-8 h-8 mx-4 min-[900px]:hidden hover:cursor-pointer ${props.mode && 'text-white'}`} onClick={props.onHamclick} />
        </div>
      </nav>
      <ul className={`gap-6 flex justify-center transition-all min-[900px]:hidden ${props.hamMode ? 'max-h-50 opacity-100 py-6' : 'max-h-0 opacity-0 py-0'} ${props.mode && 'text-white'}`}>
        <li className='cursor-pointer'>Products</li>
        <li className='cursor-pointer'>Pricing</li>
        <li className='cursor-pointer'>About</li>
        <li className='cursor-pointer'>Blog</li>
        <li className='cursor-pointer'>Contact</li>
      </ul>
    </div>
  )
}

export default Navbar