import React from 'react'
import CNLogo from '../../components/CNLogo'
import { useParams } from 'react-router-dom'
import { Mixpanel } from '../../config/Mixpanel'
import Constants from '../../common/constants'
import LoginLogo from '../../components/Navbar/NavBarRight/LoginLogo'
import { useSelector } from 'react-redux'

const CertificateVerificationNavbar = ({certificateData}) => {
  
   const userDetails = useSelector((store) => store?.certificateVerification?.userInfo);
  const buttonStyles = {
    style1 : 'w-[142px] h-[41px] text-[#7fc241] border-2 border-[#7fc241] text-[16px] mr-1 ml-1 rounded-lg font-semibold md:text-[18px]',
    style2 : 'w-[142px] h-[41px] text-black bg-[#7fc241] border-2 border-[#7fc241] text-[16px] ml-1 mr-1  rounded-lg font-semibold md:text-[18px]'
  }
  
  const condition = (certificateData?.certificate_type ==="personalized"|| certificateData?.certificate_type==="skill" || certificateData?.certificate_type ==="task" || !certificateData?.certificate_type ) ? true : false;
  return (
    <div className='h-[72px]  flex flex-col justify-center items-center  bg-[#1b3f63]' style={{ boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.25)' }}>
      <div className='w-[80%] flex justify-center md:justify-between items-center'>
        <div className="flex items-center bg-white py-1 px-2 rounded">
          <LoginLogo/>
        </div>

          <div className='flex justify-center items-center hidden md:block'>
            <button className={condition ? buttonStyles.style1 :  buttonStyles.style2 } onClick={(e)=> {  Mixpanel.track(Constants.Mixpanel.GET_CERTIFIED_BUTTON_CLICKED); window.open('https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=get-certified','_blank')} }>Get Certified</button>
            <button className={condition ? buttonStyles.style2 :  buttonStyles.style1 } onClick={(e)=> { Mixpanel.track(Constants.Mixpanel.BUILD_PERSONALISED_COURSE_BUTTON_CLICKED); window.open('https://personalise.learntube.ai?utm_source=certificate-verification&utm_medium=build-course' , '_blank')} }>Build A Course</button>
          </div>
        </div> 
    </div>
  )
}

export default CertificateVerificationNavbar
