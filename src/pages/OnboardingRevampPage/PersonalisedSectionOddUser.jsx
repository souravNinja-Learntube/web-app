import Logo from './Logo'
import GraphSection from './GraphSection'
import BenefitsSection from './BenefitsSection'
import SuccessStoriesSection from './SuccessStoriesSection'
import LearntubeStatsSection from './LearntubeStatsSection'
import ReviewSection from './ReviewSection'
import RecognitionSection from './RecognitionSection'
import FAQSection from './FAQSection'
import { useSelector, useDispatch } from 'react-redux'
import useRazorpay from 'react-razorpay'
import { RAZORPAY_KEY } from '../../config/api_config'
import { dispatchUserPersonaliseCourseSelection, fetchPaymentId, fetchRazorPayStatus } from '../../redux/actions/personaliseCourse'
import { useNavigate } from 'react-router-dom'
import PricingCardOddUser from './PricingCardOddUser'
import BottomPersonaliseSectionOddUser from './BottomPersonaliseSectionOddUser'
import { useEffect } from 'react'
import { Mixpanel } from '../../config/Mixpanel'
import Constants from '../../common/constants'
import OurLearnersWorkAt from '../../components/Carousel'
import './index.css'
import { useSearchParams } from "react-router-dom";

const PersonalisedSectionOddUser = ({ userInterests, userName }) => {

    const onboardingData = useSelector(store => store?.personaliseCourse?.onboardingData)
    const skillName = useSelector(state => state.personaliseCourse?.skill_name)
    const skillslug = useSelector(state => state.personaliseCourse?.skill_slug)
    const uuid = useSelector(state => state?.personaliseCourse?.UUID)
    const email = useSelector(store => store?.profileDetails?.email)
    const phoneNumber = useSelector(state => state?.profileDetails?.['phone-number'])
    const customisedSkill = useSelector(state => state.personaliseCourse?.customSkillSelected)
    
    const dispatch = useDispatch()
    const Razorpay = useRazorpay()
    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()

    useEffect(() => {
        Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_ODD_USER_PAGE, {
            distinct_id: email
        })
    }, [])

    const razorpayHandler = ((callback) => {
        dispatch(fetchPaymentId(uuid, 199, "Personalise Course", successObj => {
            const options = {
                key: RAZORPAY_KEY,
                amount: `${199 * 100}`,
                currency: "INR",
                name: skillName,
                description: "Personalise Course",
                order_id: successObj?.razorpay_order_id,
                modal: {
                    "ondismiss": function () {
                        callback()
                    }
                },
                handler: (res) => {
                    getOrderStatusSuccess(res)
                    callback();
                },
                prefill: {
                    name: userName,
                    email: email,
                    contact: phoneNumber,
                },
                // notes: {
                //     address: "Razorpay Corporate Office"
                // },
                theme: {
                    color: "#26CBA7"
                }
            }
            const razorpayInitializor = new Razorpay(options)
            razorpayInitializor.on("payment.failed", function (response) {
                getOrderStatusFailure(response)
                callback()
            })
            razorpayInitializor.open()
        }))
    })

    const getOrderStatusSuccess = async (response) => {
        console.log(response)
        await dispatch(fetchRazorPayStatus({
            uuid: uuid,
            payment_id: response?.razorpay_payment_id,
            order_id: response?.razorpay_order_id,
            isError: false,
            razorpay_signature: response?.razorpay_signature,
            errorObj: {}
        }))
        await dispatch(dispatchUserPersonaliseCourseSelection(true))
        window.location.href = `https://personalise.learntube.ai/onboarding/loader-1?skill_slug=${skillslug}&uuid=${uuid}&email=${email}&name=${userName}`
    }

    const getOrderStatusFailure = async (response) => {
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
            {/* <Arrow /> */}
            <div className='absolute z-50 top-5 md:top-8 right-6 md:right-10 cursor-pointer' onClick={handleSkip}>
                <p className='text-[#1CA571] md:text-[#1983D0] underline font-semibold'>Skip</p>
            </div>
            <div className='w-full md:w-2/3 mx-auto p-4 md:p-6 '>
                <Logo/>
                <h2 className='text-center md:text-[18px] mt-4 font-semibold'>Secret Feature Unlocked:</h2>
                <h3 className='text-xl md:text-2xl text-center leading-[22px] font-semibold'>{userName?.split(" ")[0]}, We've Built A Personalized {userInterests?.skillDetails?.["skill-name"]} Course <span className='text-blue'>For You To {userInterests?.goal} 3x Faster</span></h3>

                <div className='mt-5 md:mt-10'>
                    <PricingCardOddUser
                        onboardingData={onboardingData}
                        razorpayHandler={razorpayHandler}
                        handleSkip={handleSkip}
                    />
                </div>

                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>You, Can Change Your Career Now!</h3>
                    <GraphSection />
                </div>

                <div className='mt-5 md:mt-7'>
                    <h3 className='text-left text-xl mb-2 font-semibold'>Benefits Of Our Personalised Course</h3>
                    <BenefitsSection />
                </div>
                
                <div className='mt-5 md:mt-7'>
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
                    <h3 className='text-left text-xl mb-2 font-semibold'>We Are Globally Recognised</h3>
                    <RecognitionSection/>
                </div>
                <div className='mt-5 md:mt-7'>
                    <BottomPersonaliseSectionOddUser
                        onboardingData={onboardingData}
                        razorpayHandler={razorpayHandler}
                        handleSkip={handleSkip}
                    />
                </div>
                
                <div className='flex items-center justify-center mt-3'>
                    <div className='w-8 h-8'>
                        <img src="https://assets.learntube.ai/files/Onboarding_Revamp/image%20532.png?updatedAt=1694587310461" className='w-full h-full object-cover'  alt="money back" />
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

export default PersonalisedSectionOddUser