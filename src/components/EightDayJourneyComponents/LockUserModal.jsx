import { Dialog } from "@headlessui/react"
import { useEffect, useState } from 'react'
import { IKImage } from "imagekitio-react"
import { useSelector } from "react-redux"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTimes, faCheck } from "@fortawesome/free-solid-svg-icons"
import { useRef } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { checkUserAccess } from "../../redux/actions/authentication"
import { useDispatch } from "react-redux"
import { downgradeAccount } from "../../redux/actions/userActivity"
import Constants from "../../common/constants"
import { Mixpanel } from "../../config/Mixpanel"

export default function LockUserModal() {

    const [openModal, setOpenModal] = useState(false)
    const user_name = useSelector((store) => store?.profileDetails?.name);
    const [downgraded, setDowngraded] = useState(false)
    const [downgradedMessage, setDowngradedMessage] = useState(false)
    const scrollRef = useRef()
    const location = useLocation()
    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const navigate = useNavigate()
    const email = useSelector((store) => store?.profileDetails?.email);
    const is_whatsapp = useSelector((store)=> store?.userActivity?.is_whatsapp);

    const freePlanPerks = [
        {
            text: "Free Learning Access",
            isChecked: true
        },
        {
            text: "Job Support",
            isChecked: false
        },
        {
            text: "Certificates",
            isChecked: false
        },
        {
            text: "Access to 900+ Hirining Partners",
            isChecked: false
        },
        {
            text: "Live Workshops",
            isChecked: false
        },
        {
            text: "Practical Projects",
            isChecked: false
        },
    ]
   
    useEffect(()=>{

        if(is_whatsapp){

            Mixpanel.track(Constants.Mixpanel.WALL_VISIT, {
                distinct_id: email
            });

        }

    },[])



    useEffect(() => {
        
        if (location.pathname === '/pricing' || user_id === 0 || user_id === null || user_id === undefined)
            setOpenModal(false)
        else {
            dispatch(checkUserAccess((successObj) => {
                console.log(successObj)
                if (successObj?.user_access_state === 'trial_blocked') {
                    setOpenModal(true)
                }
                else {
                    setOpenModal(false)
                }

            }, (err) => { }))
        }
    }, [location.pathname])

    return (
        <div>
            <Dialog open={openModal} onClose={() => null}
                as="div"
                style={{ zIndex: '9999999999' }}
                className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 -mt-10 justify-center flex-col items-center">
                <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                <Dialog.Title />
                <Dialog.Description />
                {
                    !downgraded ?
                        <div className='relative bg-white z-10 md:w-1/4 lg:w-1/4 md:h-4/5 w-5/6 rounded-xl flex flex-col justify-start py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/8_day_journey/lockKey.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1669360270828'
                                transformation={[{
                                    "height": "150",
                                    "width": "150",
                                }]}
                                className="h-40 w-40"
                            />
                            <h1 className="font-bold text-xl mt-3">{user_name?.split(" ")?.[0]}, Your LearnTube Max trial is Over!</h1>
                            <p className="my-4">To enjoy certified learning, live workshops & 120% placement support invest in your career growth with the Max plan</p>
                            <div className="flex justify-center items-center w-full">
                                <button className="border-2 mx-2 border-[#086788] px-4 text-sm py-2 text-[#086788] font-semibold rounded-3xl my-3" onClick={() =>
                                    {
                                        Mixpanel.track(Constants.Mixpanel.WALL_EXPLORE, {
                                            distinct_id: email
                                        });

                                        navigate('/pricing')}}>Explore All Plans</button>
                                <button className="mx-2 bg-gradient-to-r from-[#13A0BD] to-[#086788] px-4 text-sm py-2 text-white font-semibold rounded-3xl my-3" onClick={(e)=>{
                                    Mixpanel.track(Constants.Mixpanel.WALL_EXPLORE, {
                                        distinct_id: email
                                    });
                                    navigate('/pricing?section=3')
                                }}>Explore Max Plan</button>
                            </div>
                            <p className="my-3 text-[#086788] underline offset-2 cursor-pointer" onClick={() => {
                                Mixpanel.track(Constants.Mixpanel.WALL_DOWNGRADE_1, {
                                    distinct_id: email
                                });
                                setDowngraded(true)}}>Downgrade to Free Plan</p>
                        </div>
                        :
                        <div className='relative bg-white z-10 md:w-1/4 lg:w-1/4 md:h-4/5 w-5/6 rounded-xl h-[37rem] flex flex-col justify-start py-4 px-4 items-center md:p-4 text-center shadow-2xl overflow-auto'>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/8_day_journey/downgradeOption.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1669702226246'
                                transformation={[{
                                    "height": "150",
                                    "width": "150",
                                }]}
                                className="h-44 w-44"
                            />
                            <h1 className="font-bold text-xl mt-3">Are you sure, {user_name?.split(" ")?.[0]}?</h1>
                            <p className="my-4">In the free plan you get</p>
                            <div className="w-full grid grid-cols-2 gap-2 my-2">
                                {freePlanPerks.map(item => (
                                    <div className="flex justify-start items-center text-sm">
                                        {item?.isChecked ? <FontAwesomeIcon icon={faCheck} className={"mr- text-[#2ECC71]"} size="xl" /> : <FontAwesomeIcon icon={faTimes} className={"mr-1 text-[#FF2633]"} size="xl" />}
                                        <p className="text-left ml-1">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm my-1">
                                For the price of just <span className="font-semibold">1 coffee/month</span> do you really want to <span className="font-semibold">risk lakhs</span> worth of career growth?
                            </p>
                            <p className="text-sm my-1">
                                To make the decision easier, we have <span className="font-semibold">unlocked a 60% discount,</span> specially for you, just for TODAY.
                            </p>
                            <div className="flex justify-center items-center w-full">
                                <button className="border-2 mx-2 md:text-sm border-[#086788] px-4 text-supertiny py-2 text-[#086788] font-semibold rounded-3xl my-3" onClick={() => {
                                    setDowngradedMessage(true)
                                    setTimeout(() => {
                                        scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                    }, 100)
                                    Mixpanel.track(Constants.Mixpanel.WALL_DOWNGRADE_2, {
                                        distinct_id: email
                                    });

                                }}>Downgrade & Lose Career Growth</button>
                                <button className="mx-2 bg-gradient-to-r from-[#13A0BD] to-[#086788] px-4 md:text-sm text-supertiny py-2 text-white font-semibold rounded-3xl my-3" onClick={() => {  
                                    Mixpanel.track(Constants.Mixpanel.WALL_EXPLORE, {
                                    distinct_id: email
                                });
                                navigate('/pricing')}}>Explore Premium & Grow Career</button>
                            </div>
                            {downgradedMessage &&
                                <div ref={scrollRef}>
                                    <p className="text-xs">
                                        Note: Upon downgrading, you will <span className="font-semibold">lose access to all your existing completed course certificates.</span> Please download them right now in case you need them.
                                    </p>
                                    <div className="flex justify-center items-start w-full">
                                        <button className="border mx-2 border-[#E5303E] px-4 text-xs py-2 text-[#E5303E] font-semibold rounded my-3" onClick={() => {
                                            dispatch(downgradeAccount(successObj => {
                                                setOpenModal(false)
                                            }))
                                            Mixpanel.track(Constants.Mixpanel.WALL_DOWNGRADE_3, {
                                                distinct_id: email
                                            });
                                        }}>Downgrade Anyway</button>
                                        <div>
                                            <button className="mx-2 bg-[#2BBD13] px-4 text-xs py-2 text-white font-semibold rounded mt-3" onClick={() => {
                                                  Mixpanel.track(Constants.Mixpanel.WALL_UNLOCK, {
                                                    distinct_id: email
                                                });
                                                navigate('/pricing')
                                                }}>Unlock All @ ₹299/-</button>
                                            <div className="flex justify-center items-center">
                                                <p className="text-supertiny my-1 mr-2">30 days unlimited</p>
                                                <img
                                                    urlEndpoint="https://assets.learntube.ai/files/"
                                                    src='https://assets.learntube.ai/files/Content_player/certificate.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657958650750'
                                                    transformation={[{
                                                        "height": "150",
                                                        "width": "150",
                                                    }]}
                                                    className="h-4 w-4"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            }
                        </div>
                }
            </Dialog>
        </div>
    )
}