import { faCircleCheck } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mixpanel } from '../../config/Mixpanel'
import Constants from '../../common/constants'
import { ClipLoader } from 'react-spinners'
import './index.css'

const cradFeatures = [
    "Industry-Verified Certification",
    "Live Doubt Solving",
    "Lifetime Access to 3100+ More Courses"
]

const PricingCardOddUser = ({ razorpayHandler, handleSkip }) => {

    const [ loading, setLoading ] = useState(false)

    return (
        <div className='rounded-2xl border-2 text-center border-[#1CA571] p-4 pricing-card-linear-gradient-background'>
            <p className='text-sm md:text-xl font-semibold mb-6'>Personalised Course With Lifetime Validity</p>
            <div className='hidden md:block'>
                <div className='grid md:grid-cols-2 md:gap-x-8'>
                    {cradFeatures?.map((item, index) => (
                        <div key={index} className='bg-[#1A3A5A] flex items-center rounded-lg py-2 px-1 mt-2 justify-center'>
                            <FontAwesomeIcon icon={faCircleCheck} color='#4AAD60'/>
                            <p className='text-sm  ml-2 font-semibold'>{item}</p>
                        </div>
                    ))}
                    <div className='bg-[#1A3A5A] flex items-center rounded-lg py-2 px-1 mt-2 justify-center'>
                        <FontAwesomeIcon icon={faCircleCheck} color='#4AAD60'/>
                        <p className='text-sm  ml-2 font-semibold'>Early Bird Discount: ₹199 <span className='text-[#FF2633]'>₹</span><span className='text-[#FF2633] line-through'>1199</span></p>
                    </div>
                </div>
                <div className='flex w-full flex-col mt-4 md:mt-8 gap-y-2 md:flex-row md:justify-between md:items-center md:gap-x-2'>
                    <div className='md:w-1/2'>
                        <div className='bg-[#1CA571] w-full flex justify-center cursor-pointer items-center p-2 rounded-lg' onClick={() => {
                            Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_PERSONALISE_PAYMENT)
                            setLoading(true)
                            razorpayHandler(() => setLoading(false))
                        }}>
                            {loading ? <div className='flex justify-center items-center'>
                                <ClipLoader color='black' size={20} />
                            </div> : <>
                                <div>
                                    <p className='font-semibold'>Unlock Personalised Course</p>
                                </div>
                                <div className='ml-3'>
                                    <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Arrow.png?updatedAt=1694517910311" width={34} height={34} alt="right arrow" />
                                </div>
                            </>}
                        </div>
                        <p className='text-xs mt-1'><span className='text-[#3AE71E]'>8/10</span> Candidates Got Hired Who Took This Course</p>
                    </div>
                    <p className='text-center font-semibold -mt-5'>or</p>
                    <div className='md:w-1/2'>
                        <div className='bg-[#0E2C4B] w-full border-2 flex justify-center items-center border-[#1983D0] cursor-pointer py-3 rounded-lg' onClick={() => {
                            Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_NORMAL)
                            handleSkip()
                        }}>
                            <p className='text-[#1983D0] font-semibold'>Continue To Standard Course (Free)</p>
                        </div>
                        <p className='text-xs mt-1'>Verified certificate not included</p>
                    </div>
                </div>
            </div>
            <div className='md:hidden'>
                <div className='w-full h-full'>
                    <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Group%206771.png?updatedAt=1695122606515" alt="demo certificate" className='w-full h-auto'/>
                </div>
                <div className='mt-4'>
                    {cradFeatures?.map((item, index) => (
                        <div key={index} className='bg-[#0B1332] flex items-center rounded-lg py-2 px-1 mt-2 justify-center'>
                            <FontAwesomeIcon icon={faCircleCheck} color='#4AAD60'/>
                            <p className='text-sm  ml-2 font-semibold'>{item}</p>
                        </div>
                    ))}
                </div>
                <div className='bg-[#1CA571] mt-4 w-full flex justify-center cursor-pointer items-center p-2 rounded-lg' onClick={() => {
                    Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_PERSONALISE_PAYMENT)
                    setLoading(true)
                    razorpayHandler(() => setLoading(false))
                }}>
                    {loading ? <div className='flex justify-center items-center'>
                        <ClipLoader color='black' size={20} />
                    </div> : <>
                        <div>
                            <p className='font-semibold'>Unlock Personalised Course</p>
                            <p className='text-xs font-medium'>Early Bird Discount: ₹199 <span className='text-[#FF2633]'>₹</span><span className='text-[#FF2633] line-through'>1199</span></p>
                        </div>
                        <div className='ml-3'>
                            <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Arrow.png?updatedAt=1694517910311" width={34} height={34} alt="right arrow" />
                        </div>
                    </>}
                </div>
                <p className='text-center font-semibold my-2'>or</p>
                <div className='bg-[#0E2C4B] w-full border-2 border-[#1983D0] cursor-pointer p-2 rounded-lg' onClick={() => {
                    Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_TOP_NORMAL)
                    handleSkip()
                }}>
                    <p className='text-[#1983D0] font-semibold'>Continue To Standard Course (Free)</p>
                    <p className='text-xs font-medium'> Verified certificate not included</p>
                </div>
            </div>
        </div>
    )
}

export default PricingCardOddUser