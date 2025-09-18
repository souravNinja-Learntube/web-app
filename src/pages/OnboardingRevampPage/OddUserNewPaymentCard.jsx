import React, { useState } from 'react'
import { ClipLoader } from 'react-spinners'
import { Mixpanel } from '../../config/Mixpanel'
import Constants from '../../common/constants'
import { useSelector } from 'react-redux'

const image = [
    'https://assets.learntube.ai/files/Onboarding_Revamp/Group%209182.png?updatedAt=1696487431812',
    'https://assets.learntube.ai/files/Onboarding_Revamp/Group%209186.png?updatedAt=1696680835936',
    'https://assets.learntube.ai/files/Onboarding_Revamp/thir-mobile.svg?updatedAt=1696918072950'
]

const imageDesktop = [
    'https://assets.learntube.ai/files/Onboarding_Revamp/Group%208300%20(2).png?updatedAt=1696658471513',
    'https://assets.learntube.ai/files/Onboarding_Revamp/Group%208300%20(3).png?updatedAt=1696658556723',
    'https://assets.learntube.ai/files/Onboarding_Revamp/Group%208300%20(4).png?updatedAt=1696658636436'
]


const OddUserNewPaymentCard = ({ razorpayHandler, handleSkip, customSkillSelected }) => {

    const [ loading, setLoading ] = useState(false)
    const [ personaliseSelected, setPersonaliseSelected ] = useState(false)
    const [ normalSelected, setNormalSelected ] = useState(false)
    const skillName = useSelector(state => state.personaliseCourse?.skill_name)

    const handleToggle1 = () => {
        if (!personaliseSelected){
            setPersonaliseSelected(true)
        }
        setNormalSelected(false)
    }
    
    const handleToggle2 = () => {
        if (!normalSelected){
            setNormalSelected(true)
        }
        setPersonaliseSelected(false)
    }

    return (
        <div className='bg-[#2D4F71] w-full p-4 md:p-6 rounded-xl'>
            <h3 className='md:text-xl font-bold'>Select Your Journey</h3>
            <div className='flex justify-between w-full mt-2'>
                <div className={`w-[48%] cursor-pointer flex items-center justify-center ${personaliseSelected ? 'bg-[#1CA571] text-white shadow-custom' : 'bg-[#0E2C4B] text-[#1CA571] border-[1.5px] border-[#1CA571]'} text-sm font-semibold py-1.5 md:py-2 rounded-lg`} onClick={handleToggle1}>Personalised & Fast</div>
                <div className={` ${normalSelected ? 'bg-[#1983D0] shadow-custom' : 'text-[#1983D0] bg-[#0E2C4B] border-[1.5px]'} cursor-pointer border-[#1983D0] w-[48%] flex items-center justify-center text-sm  font-semibold py-1.5 md:py-2 rounded-lg`} onClick={handleToggle2}>Standard & Slow</div>
            </div>
            <div className='md:hidden w-full h-full mt-6'>
                <img src={personaliseSelected ? image[1] : normalSelected ? image[2] : image[0]} width={300} height={300} alt="personalize image" className='w-full h-auto'/>
            </div>
            <div className='hidden md:mt-8 md:block'>
                <div className='w-full h-full mt-6'>
                    <img src={personaliseSelected ? imageDesktop[1] : normalSelected ? imageDesktop[2] : imageDesktop[0]} alt="personalize image" className='w-full h-auto'/>
                </div>
            </div>
            
            <div className='w-[95%] md:w-full mx-auto text-center mt-5 flex flex-col md:flex-row md:justify-between items-center'>
                <div className={`bg-[#1CA571] cursor-pointer w-full rounded-lg p-2 flex justify-center items-center py-2 ${personaliseSelected ? 'btn--glow' : ''}`} onClick={() => {
                    Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_PERSONALISE_PAYMENT)
                    setLoading(true)
                    razorpayHandler(() => setLoading(false))
                }}>
                    {loading ? <div className='flex justify-center items-center'>
                        <ClipLoader color='black' size={20} />
                    </div> : 
                    <>
                        <div>
                            <h3 className='font-semibold'>Unlock Personalised Course</h3>
                            <p className='text-xs text-center font-medium'>Early Bird Discount: ₹198 <span className='text-[#FF2633]'>₹<span className='line-through'>1199</span></span></p>
                        </div>
                        <div className='w-[34px] h-[34px] ml-2'>
                            <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Arrow.png?updatedAt=1694517910311" width={34} height={34} alt="right arrow" className='w-full h-full'/>
                        </div>
                    </>}
                </div>
                <p className='font-semibold my-2 mx-3 text-center'>or</p>
                <div className={`bg-[#0E2C4B] cursor-pointer w-full border-[1.5px] p-2 rounded-lg flex flex-col justify-center items-center border-[#1983D0] ${normalSelected ? 'btn--glow' : ''}`}  onClick={() => {
                    Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_NORMAL)
                    handleSkip()
                }}>
                    <h3 className='font-semibold text-[#1983D0] text-center'>{customSkillSelected ? 'View Other Courses (Free)' : 'Continue To Standard Course (Free)'}</h3>
                    <p className='text-xs text-center font-medium'>{customSkillSelected ? `${skillName} is a paid premium course` : 'Verified certificate not included'}</p>
                </div>
            </div>
        </div>
    )
}

export default OddUserNewPaymentCard