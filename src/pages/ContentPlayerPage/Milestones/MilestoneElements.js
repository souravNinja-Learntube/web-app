import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IKImage } from 'imagekitio-react'
import React from 'react'
import { Timer } from '../Quiz/Timer'
export const MilestoneElements = 
[
  {
    id : 1,
    on_top : true,
    design_element : <div className='flex justify-start   items-center w-full'>
      <FontAwesomeIcon icon={faCheck} className='w-3 h-3 p-1 text-white bg-[#54BB6C] rounded-full mr-4'/>
      <div className='line-through opacity-[40%] text-sm'>Signup on LearnTube</div>
    </div>
  },
  {
    id : 2,
    on_top : true,
    design_element : <div className='flex justify-start items-center w-full mt-8'>
    <FontAwesomeIcon icon={faCheck} className='w-3 h-3 p-1 text-white bg-gray-300 rounded-full mr-4'/>
    <div className="flex w-full border-2 border-[#54BB6C] justify-between text-sm items-center px-4 py-1 rounded-xl " style={{ boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.17)' }}>
        <p className='font-medium'>Complete a quiz</p>
        <div className="">
          <Timer className={'leading-tight'}/>
        </div>
      </div>     
  </div>
  },
  {
    id : 3,
    on_top : true,
    design_element : <div className='flex -ml-2 justify-start items-center z-[99999] w-[100%] mt-8'>
    
    <div className="flex  w-full border-2 border-gray-300 bg-white opacity-[80%] justify-start text-sm items-center px-4 py-2 rounded-xl shadow-xl " style={{ boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.17)' }}>
      <img
            urlEndpoint="https://assets.learntube.ai/files/"
            src={"https://assets.learntube.ai/files/PRICING/img3.svg?updatedAt=1658852702475"}
            transformation={[{
                "height": "110",
                "width": "110",
            }]}
            className="h-[57px] mr-6"
        />
        <div className=''>Full-Access Unlocked</div>
      </div>     
  </div>
  },
  {
    id : 4,
    on_top : true,
    design_element : <div className='flex justify-start   items-center w-full mt-8'>
    <FontAwesomeIcon icon={faCheck} className='w-3 h-3 p-1 text-white bg-gray-300 rounded-full mr-4'/>
    <div className='line-through opacity-[40%] text-sm'>Complete The Micro-Skill in 1 day</div>
  </div>
  },
  {
    id : 5,
    on_top : true,
    design_element : <div className='flex -ml-2 justify-start items-center z-[99999] w-[100%] mt-8'>
    
    <div className="flex  w-full border-2 border-gray-300 bg-white  justify-start text-sm items-center px-4 py-2 rounded-xl shadow-xl " style={{ boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.17)' }}>
        <img src="https://assets.learntube.ai/files/Optimized_folder/certificate.svg?updatedAt=1688366004856" className="h-[57px] mr-4"
></img>
        <div className='opacity-[60%]'>Micro-skill certificate unlocked for free</div>
      </div>     
  </div>
  }
]





