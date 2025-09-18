/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Logo from './Logo'
import OddUserNewPaymentCard from './OddUserNewPaymentCard'
import BenefitsSection from './BenefitsSection'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons'
import SuccessStoriesSection from './SuccessStoriesSection'
import LearntubeStatsSection from './LearntubeStatsSection'
import ReviewSection from './ReviewSection'
import OurLearnersWorkAt from '../../components/Carousel'
import RecognitionSection from './RecognitionSection'
import FAQSection from './FAQSection'
import BottomCardVariant2 from './BottomCardVariant2'
import { dispatchUserPersonaliseCourseSelection, fetchPaymentId, fetchRazorPayStatus, fetchUserUUID } from '../../redux/actions/personaliseCourse'
import { RAZORPAY_KEY } from '../../config/api_config'
import useRazorpay from 'react-razorpay'
import { Mixpanel } from '../../config/Mixpanel'
import Constants from '../../common/constants'
import './index.css'
import { useSearchParams } from "react-router-dom";

const cradFeatures = [
    "Industry-Verified Certification",
    "Lifetime Access to 3100+ More Courses",
    "Live Doubt Solving"
]

const PersonalisedOddUserVariant2 = ({ userInterests, userName, customSkillSelected }) => {

    const customisedSkill = useSelector(state => state.personaliseCourse?.customSkillSelected)
    const onboardingData = useSelector(store => store?.personaliseCourse?.onboardingData)
    const skillName = useSelector(state => state.personaliseCourse?.skill_name)
    const email = useSelector(store => store?.profileDetails?.email)
    const phoneNumber = useSelector(state => state?.profileDetails?.['phone-number'])

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const Razorpay = useRazorpay()
    const [searchParams, setSearchParams] = useSearchParams()

    useEffect(() => {
        Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_PAGE, {
            distinct_id: email
        })
    }, [])
    console.log("this is custom skill", customSkillSelected)
    const razorpayHandler = async (callback) => {
        dispatch(fetchUserUUID(userName, email, phoneNumber, skillName, successObj => {
            dispatch(fetchPaymentId(successObj?.uuid, 198, "Personalise Course", successObject => {
                const options = {
                    key: RAZORPAY_KEY,
                    amount: `${198 * 100}`,
                    currency: "INR",
                    name: skillName,
                    description: "Personalise Course",
                    order_id: successObject?.razorpay_order_id,
                    modal: {
                        "ondismiss": function () {
                            callback()
                        }
                    },
                    handler: (res) => {
                        getOrderStatusSuccess(successObj?.uuid, res)
                        callback();
                    },
                    prefill: {
                        name: userName,
                        email: email,
                        contact: phoneNumber,
                    },
                    theme: {
                        color: "#26CBA7"
                    }
                }
                const razorpayInitializor = new Razorpay(options)
                razorpayInitializor.on("payment.failed", function (response) {
                    getOrderStatusFailure(successObj?.uuid, response)
                    callback()
                })
                razorpayInitializor.open()
            }))
        }))
        
    }
    
    const getOrderStatusSuccess = async (uuid,response) => {
        await dispatch(fetchRazorPayStatus({
            uuid: uuid,
            payment_id: response?.razorpay_payment_id,
            order_id: response?.razorpay_order_id,
            isError: false,
            razorpay_signature: response?.razorpay_signature,
            errorObj:{}
        }))
        await dispatch(dispatchUserPersonaliseCourseSelection(true))
        window.location.href = `https://personalise.learntube.ai/onboarding/loader-1?uuid=${uuid}`
    }

    const getOrderStatusFailure = async (uuid, response) => {
        dispatch(fetchRazorPayStatus({
            uuid: uuid,
            payment_id: response?.error?.metadata?.payment_id,
            order_id: response?.error?.metadata?.order_id,
            isError: true,
            razorpay_signature: "",
            errorObj: { ...response?.error }
        }))
    }

    const handleSkip = () => {
        if (customisedSkill){
            if(searchParams.get("course")){
                navigate(`/popular-course/${searchParams?.get("course")}`);
              }
              else{
         navigate('/courses')}
              
        }else{
            navigate(`/${onboardingData.course_slug}/${onboardingData.skill_slug}/${onboardingData.mskill_slug}/${onboardingData.id}`)
        }
    }

    return (
        <div className='min-h-screen text-white parent-radial-gradient-background' >
            <div className='absolute z-50 top-5 md:top-8 right-6 md:right-10 cursor-pointer' onClick={() => {
                Mixpanel.track(Constants.Mixpanel.ODD_USER_SKIP_BUTTON)
                handleSkip()
            }}>
                <p className='text-[#1983D0] underline font-semibold'>Skip</p>
            </div>
            <div className='w-full md:w-2/3 mx-auto p-4 md:p-6 '>
                <Logo/>
                <h2 className='text-xl text-center font-semibold mt-6 leading-6'>{userName?.split(" ")[0]}, What {userInterests?.skillDetails?.["skill-name"]} Journey Do You Want <span className='text-[#00C1FF]'>For You To {userInterests?.goal}</span></h2>
                <div className='mt-6'>
                    <OddUserNewPaymentCard
                        razorpayHandler={razorpayHandler}
                        handleSkip={handleSkip}
                        customSkillSelected={customSkillSelected}
                    />
                </div>
                <div className='mt-7 md:hidden'>
                    <h2 className='text-xl font-semibold mb-2 leading-6'>What Will You Get With Personalised Course</h2>
                    <div className='bg-[#2D4F71] rounded-2xl p-4'>
                        <div className='w-full'>
                            <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Group%206770.png?updatedAt=1694519221181" alt="demo certificate" className='w-full h-auto'/>
                        </div>
                        <div>
                            {cradFeatures?.map((item, index) => (
                                <div key={index} className='bg-[#1C3956] flex items-center rounded-lg py-2 px-1 mt-2 justify-center'>
                                    <FontAwesomeIcon icon={faCircleCheck} color='#4AAD60'/>
                                    <p className='text-sm ml-2 font-semibold'>{item}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
                <div className='mt-6'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Benefits Of Our Personalised Course</h3>
                    <BenefitsSection/>
                </div>
                <div className='mt-6 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Success Stories</h3>
                    <SuccessStoriesSection />
                </div>
                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>LearnTube Stats</h3>
                    <LearntubeStatsSection />
                </div>
                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Our Learners Really Love Us</h3>
                    <ReviewSection/>
                </div>
                <div className='mt-6 md:mt-8'>
                    <h2 className='text-xl font-semibold mb-2 md:mb-3'>Our Learners Work At</h2>
                    <OurLearnersWorkAt/>
                </div>
                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Recognised By</h3>
                    <RecognitionSection/>
                </div>
                <div>
                    <BottomCardVariant2
                        razorpayHandler={razorpayHandler}
                        handleSkip={handleSkip}
                        customSkillSelected={customSkillSelected}
                    />
                </div>
                <div className='flex items-center justify-center mt-3'>
                    <div className='w-8 h-8'>
                        <img src="https://assets.learntube.ai/files/Onboarding_Revamp/image%20532.png?updatedAt=1694587310461" className='w-full h-full object-cover'  alt="money back image" />
                    </div>
                    <p className='text-xs ml-1.5'>100% Moneyback Gurantee</p>
                </div>
                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Frequently Asked Questions</h3>
                    <FAQSection/>
                </div>
            </div>
        </div>
    )
}

export default PersonalisedOddUserVariant2