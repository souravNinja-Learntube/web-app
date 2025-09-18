import React from 'react'
import { useNavigate } from "react-router-dom";
const PremiumButton = () => {
  const navigate = useNavigate();
  return (
    <div style={{
        background: 'linear-gradient(90deg, #FEF08A 0%, #FACC15 50%, #CA8A04 100%)',
        boxShadow: '0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1)'
    }} className='w-[160px] h-[38px] flex items-center text-sm px-2 py-2 font-medium rounded cursor-pointer'
    onClick={(e)=> navigate('/pricing')}
    >
        <div className='w-[22px] h-auto mr-2'>
            <img src="https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860" alt="crown icon" className='w-full h-auto rounded-full object-cover' />
        </div>
        
        Premium Feature
    </div>
  )
}

export default PremiumButton