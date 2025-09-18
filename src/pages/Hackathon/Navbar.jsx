import React, { useState } from 'react';
import './index.css'

const Navbar = ({regRef, guideRef, judgeRef, aboutRef}) => {

    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

  return (
    <nav className={`flex justify-between items-center md:mx-24 ${isOpen ? 'mx-0' : 'mx-3'} pt-4 mb-4 relative`}>
        <div
            className='flex items-center rounded-md py-1 px-2 gradient-background'
        >
           <div className="flex w-fit items-center gap-2  rounded-md  py-0.5">
      <img
        src="https://assets.learntube.ai/files/post-payment-updates/image%2011.svg?updatedAt=1728356261811"
        loading="eager"
        alt=""
        className="h-[1.75rem] w-[1.75rem]"
      />
      <p className="text-md font-medium text-black">LearnTube.ai</p>
    </div>
        </div>

        <div className="block lg:hidden">
            <div className="hamburger" onClick={toggleMenu}>
                <div className="hamburger-box">
                    <div className="hamburger-inner"></div>
                </div>
            </div>
        </div>
            
        <div className={`text-white gap-6 hidden md:flex ${isOpen ? 'inset-0' : 'hidden'}`}>
            <div className='cursor-pointer' onClick={() => regRef.current.scrollIntoView({behavior:'smooth'})}>Apply</div>
            <div className='cursor-pointer' onClick={() => guideRef.current.scrollIntoView({behavior:'smooth'})}>Guidelines</div>
            <div className='cursor-pointer' onClick={() => judgeRef.current.scrollIntoView({behavior:'smooth'})}>Judges</div>
            <div className='cursor-pointer' onClick={() => aboutRef.current.scrollIntoView({behavior:'smooth'})}>About Us</div>
        </div>
        <div className={`text-white font-extrabold text-3xl flex flex-col mx-0 h-screen justify-evenly items-center ${isOpen ? 'inset-0 bg-gray-700 opacity-90' : 'hidden'} absolute`}>
            <div className='cursor-pointer' onClick={() => {regRef.current.scrollIntoView({behavior:'smooth'})
        setIsOpen(!isOpen)}}>Apply</div>
            <div className='cursor-pointer' onClick={() => {guideRef.current.scrollIntoView({behavior:'smooth'})
        setIsOpen(!isOpen)}}>Guidelines</div>
            <div className='cursor-pointer' onClick={() => {judgeRef.current.scrollIntoView({behavior:'smooth'})
        setIsOpen(!isOpen)}}>Judges</div>
            <div className='cursor-pointer' onClick={() => {aboutRef.current.scrollIntoView({behavior:'smooth'})
        setIsOpen(!isOpen)}}>About Us</div>
        </div>
    </nav>
  )
}

export default Navbar