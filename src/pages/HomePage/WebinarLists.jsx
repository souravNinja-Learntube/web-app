import Slider from "react-slick";
import './webinarColor.css';
import { ReactComponent as Calender } from './assets/calender.svg'
import { ReactComponent as Time } from './assets/time.svg'
import moment from "moment";
import { useSelector } from "react-redux";
import Gamification from '../../components/Gamification'
import { useGamification } from "../../context/GamificationContext";
import { leadScoringActivity, userActivity } from "../../common/constants";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Dialog } from "@headlessui/react"
import { IKImage } from "imagekitio-react";
import { useDispatch } from "react-redux";
import { subscribeToWebinar } from "../../redux/actions/userActivity";
import { faStopCircle } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createLeadScore } from "../../redux/actions/pricing";
import { useEffect } from "react";
import { useRef } from "react";
import Spinner from "../../components/Spinner";
import PremiumButton from "../../components/PremiumButton";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

export default function WebinarLists({ webinarData, setWebinarData,section}) {

    const settings = {
        dots: false,
        slidesToShow: 3,
        rows: 1,
        speed: 300,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "linear",
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    infinite: true,
                    dots: false,
                    arrows: false,
                    swipeToSlide: true,
                },
            },
        ],
    };

    const user_plan = useSelector(store => store?.userSubscription?.role_type)
    const { setOpenConfirmationModal, setType } = useGamification();
    const user_id = useSelector(store => store?.profileDetails?.id)
    const navigate = useNavigate()
    const [openWebinarModal, setOpenWebinarModal] = useState(false)
    const dispatch = useDispatch()
    const [currentWebinar, setCurrentWebinar] = useState()
    const [mskillCompleted, setMskillCompleted] = useState()
    const [webinarType, setWebinarType] = useState(userActivity?.WEBINAR_REGISTRATION_FREE)
    const sectionRef = useRef();
    const userCoinActivity = useSelector(store => store?.userActivity?.user_coin_activity)

    // const subscription_type = useSelector(store => store?.userSubscription?.role_type)
    const lastMskill = useSelector(store => store?.userActivity?.user_last_content_played)

    useEffect(() => {
         
        setMskillCompleted(userCoinActivity?.find(item => item?.activity_type == 'mskill_completed'))
    
        setTimeout(()=> {
            if(section === 'webinars'){
            sectionRef.current.scrollIntoView({behavior : 'smooth'})
            }
        } ,2000 )
    }, [])

    // console.log(mskillCompleted)

    function webinarRegistration(data) {
        dispatch(subscribeToWebinar(data?.id, data?.webinar?.id, user_id, successObj => {
            let filteredWebinar = webinarData.map(item => {
                if (item?.id == successObj?.broadcast_id && item?.webinar?.id == successObj?.webinar_id) {
                    item.user_registration = true
                    return item
                } else {
                    return item
                }
            })

            setWebinarData(filteredWebinar)
            dispatch(createLeadScore(user_id, leadScoringActivity.REGISTERED_WEBINAR.type));
            toast.success("You have successfully registered for the webinar. Please check your email for more details.")
        }, errorObj => {
            toast.error("Something Went Wrong. Please Try Again Later")
        }))
    }

    function isWebinarLive(item) {
        
        if (item?.date * 1000 < Date.now()) {
            console.log('calling')
            return true
        }

        return false
    }

    // console.log(webinarData)

    return (
        <div className="container mx-auto flex flex-col gap-2 py-2 md:w-3/4 md:content-center z-[1] mb-10" ref={sectionRef} >
            <div className="flex flex-col justify-start items-start w-full h-full">
                <div className="mt-5 md:mt-7 mb-4 mx-1 md:mx-0 flex justify-between w-full items-center">
                    <h2 className="text-white text-lg font-bold md:text-2xl ml-2 md:ml-0" >
                        Upcoming Webinars
                    </h2>
                    <div className="md:mr-1 mr-2">
                        <PremiumButton/>
                    </div>
                </div>
                {webinarData?.length > 0 ? <div className="mt-1 md:mt-4 w-full webinar-scroll">
                    <Slider {...settings}>
                        {webinarData?.length > 0 && webinarData?.map(item => (
                            <div className="w-full h-full px-1 flex flex-col justify-between items-center relative">
                                <div className="bg-white w-full flex flex-col justify-between items-center rounded-b-sm">
                                <LazyLoadImage
                                    src={item?.webinar_thumbnail}
                                    alt=""
                                    effect="blur"
                                    className="w-full"
                                    width={'100%'}
                                    // height={window.innerWidth > 758 ? '200px': '100px'}
                                    style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                                    placeholderSrc={'/img/webinar-small.webp'}
                                    />
                                    {/* <img src={item?.webinar_thumbnail} alt="" className="w-full md:h-[12rem] h-[8rem] object-cover" /> */}
                                    <div className="md:p-2 p-1 flex flex-col justify-between items-start w-full md:h-[12rem] h-[11rem] overflow-y-auto">
                                        <h2 className="font-bold md:text-sm text-xs md:my-3 my-2">
                                            {item?.webinar?.title}
                                        </h2>
                                        <div className="flex md:w-[90%] w-full justify-between items-center mb-2 md:flex-row flex-col">
                                            <div className="flex mb-1 md:mb-0 justify-start items-center md:w-auto w-full">
                                                <Calender />
                                                <p className="ml-2 md:text-sm text-xs">{moment(item?.date ? item?.date * 1000 : Date.now())?.format('MMM Do YYYY')}</p>
                                            </div>
                                            <div className="flex justify-start items-center md:w-auto w-full">
                                                <Time />
                                                <p className="ml-2 md:text-sm text-xs">{moment(item?.date ? item?.date * 1000 : Date.now())?.format('LT')}</p>
                                            </div>
                                        </div>
                                        <p className="md:text-sm text-xs" dangerouslySetInnerHTML={{ '__html': item?.webinar_description }}></p>
                                    </div>
                                    {
                                        user_plan == 'basic' ?
                                            <button className="my-5 bg-[#F87E2F] w-[90%] text-white font-semibold py-2 rounded-sm disabled:bg-gray-400" disabled={item?.user_registration} onClick={() => {
                                                if (!user_id) {
                                                    navigate('/login')
                                                } else {
                                                    if (mskillCompleted?.activity_count < 2) {
                                                        setOpenWebinarModal(true)
                                                        setCurrentWebinar(item)
                                                    } else {
                                                        if (item?.is_free) {
                                                            setCurrentWebinar(item)
                                                            setWebinarType(userActivity?.WEBINAR_REGISTRATION_FREE)
                                                            setOpenConfirmationModal(true)
                                                            setType(userActivity?.WEBINAR_REGISTRATION_FREE?.type)
                                                            // webinarRegistration(item)
                                                        } else {
                                                            setOpenWebinarModal(true)
                                                            setCurrentWebinar(item)
                                                        }
                                                    }
                                                    // setOpenConfirmationModal(true)
                                                }
                                            }}>
                                                {item?.user_registration ? 'Registered' : isWebinarLive(item) ? 'Live' : 'Register Now'}
                                            </button>
                                            :
                                            <button className="my-5 bg-[#F87E2F] w-[90%] text-white font-semibold py-2 rounded-sm disabled:bg-gray-400" disabled={item?.user_registration} onClick={() => {
                                                if (!user_id) {
                                                    navigate('/login')
                                                }
                                                else {
                                                    if (mskillCompleted?.activity_count < 2) {
                                                        setOpenWebinarModal(true)
                                                        setCurrentWebinar(item)
                                                    }
                                                    else {
                                                        setCurrentWebinar(item)
                                                        setWebinarType(userActivity?.WEBINAR_REGISTRATION_FREE)
                                                        setOpenConfirmationModal(true)
                                                        setType(userActivity?.WEBINAR_REGISTRATION_FREE?.type)
                                                        // webinarRegistration(item)
                                                        // webinarRegistration(item)
                                                    }
                                                }
                                            }}>{item?.user_registration ? 'Registered' : isWebinarLive(item) ? 'Live' : 'Register Now'}</button>

                                    }
                                </div>
                                {
                                    item?.is_free &&
                                    <div className="absolute top-2 right-3 text-xs text-white bg-yellow-500 rounded-xl px-3 py-1">Free</div>

                                }
                            </div>
                        ))}
                    </Slider>
                </div> :    
                <Spinner  
                className={
                    " self-center items-center justify-center "
                }/>}
            </div >
            <Dialog open={openWebinarModal}
                onClose={() =>
                    setOpenWebinarModal(false)
                }
                as="div"
                style={{ zIndex: '99999999' }}
                className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 justify-center flex-col items-center">
                <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                <Dialog.Title />
                <Dialog.Description />
                {(user_plan != 'basic') ?
                    <div className='bg-white z-10 md:w-2/3 lg:w-[23rem] md:h-[23rem] w-5/6 h-[23rem] rounded-2xl flex flex-col justify-between py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={`https://assets.learntube.ai/files/homepage-banner/webinar.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666176870150`}
                            className="w-2/4 h-2/4"
                            transformation={[{
                                "height": "260",
                                "width": "260",
                            }]}
                        />
                        {mskillCompleted?.activity_count < 2 ?
                            <>
                                <h2 className="font-bold text-xl">Complete atleast 2 Micro-skill courses to unlock!</h2>
                                <p>You are not eligible for live sessions yet. Please complete 2+ micro-skills.</p>
                                {lastMskill && <div className="md:w-[90%] w-full flex justify-between">
                                    <button className="text-[#13A0BD] px-5 mx-auto py-2 border-2 border-[#13A0BD] rounded-3xl text-sm md:text-base" onClick={(e) => {
                                        navigate(`${lastMskill}`)
                                    }}>Continue Learning</button>
                                </div>}
                            </>
                            :
                            <>
                                <h2 className="font-bold text-xl">This is a paid Feature</h2>
                                <p>To access this webinar upgrade to pro plan or use coins to unlock this webinar.</p>
                                <div className="md:w-[90%] w-full flex justify-between">
                                    <button className="text-[#13A0BD] px-5 py-2 border-2 border-[#13A0BD] rounded-3xl text-sm md:text-base" onClick={(e) => {
                                        e.stopPropagation()
                                        setOpenWebinarModal(false)
                                        setOpenConfirmationModal(true);
                                        setWebinarType(userActivity?.WEBINAR_REGISTRATION_PAID)
                                        setType(userActivity?.WEBINAR_REGISTRATION_PAID.type)
                                    }}>Use Coins</button>
                                    <button className="bg-[#13A0BD] px-5 py-2 text-white rounded-3xl text-sm md:text-base" onClick={() => navigate('/pricing')}>Upgrade To Pro</button>
                                </div>
                            </>
                        }
                    </div>
                    :
                    <div className='bg-white z-10 md:w-2/3 lg:w-[23rem] md:h-[23rem] w-5/6 h-[23rem] rounded-2xl flex flex-col justify-between py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={`https://assets.learntube.ai/files/homepage-banner/webinar.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666176870150`}
                            className="w-2/4 h-2/4"
                            transformation={[{
                                "height": "260",
                                "width": "260",
                            }]}
                        />
                        <h2 className="font-bold text-xl">This is a paid Feature</h2>
                        <p>To access this webinar upgrade to pro plan or use coins to unlock this webinar.</p>
                        <div className="md:w-[90%] w-full flex justify-between">
                            <button className="text-[#13A0BD] px-5 py-2 border-2 border-[#13A0BD] rounded-3xl text-sm md:text-base" onClick={(e) => {
                                e.stopPropagation()
                                setOpenWebinarModal(false)
                                setOpenConfirmationModal(true);
                                setWebinarType(userActivity?.WEBINAR_REGISTRATION_PAID)
                                setType(userActivity?.WEBINAR_REGISTRATION_PAID.type)
                            }}>Use Coins</button>
                            <button className="bg-[#13A0BD] px-5 py-2 text-white rounded-3xl text-sm md:text-base" onClick={() => navigate('/pricing')}>Upgrade To Pro</button>
                        </div>
                    </div>
                }
            </Dialog>
            <Gamification callback={() => webinarRegistration(currentWebinar)} modalType={webinarType?.type} activityDetails={webinarType}>
            </Gamification>
        </div >
    )
}

