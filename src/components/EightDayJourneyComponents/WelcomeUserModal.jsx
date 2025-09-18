import { Dialog } from "@headlessui/react"
import { useState } from 'react'
import { IKImage } from "imagekitio-react"
import { useSelector } from "react-redux"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { getUserCoinsTally, welcomeModalDismiss } from "../../redux/actions/userActivity"

export default function WelcomeUserModal() {

    const user_name = useSelector((store) => store?.profileDetails?.name);
    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const [openModal, setOpenModal] = useState(false)
    const welcome_modal = useSelector(store => store?.userActivity?.welcome_modal)
    const userSubscription = useSelector(store => store?.userSubscription)
    const userCoinActivity = useSelector(store => store?.userActivity?.user_coin_activity)
    const authenticated = useSelector(store => store?.authentication)

    console.log(userCoinActivity);
    useEffect(() => {
        
            if (userCoinActivity?.find(item => item?.activity_type === 'signin')?.activity_count < 1) {
                if (welcome_modal) {
                    setOpenModal(false)
                }
                else {
                    if (userSubscription?.current_subscription_status === 'live' && userSubscription?.subscription_type === 'trial') {
                        setOpenModal(true)
                    } else {
                        setOpenModal(false)
                    }
                }
            }
            else {
                if (authenticated){
                    dispatch(welcomeModalDismiss())
                    setOpenModal(false)
                }
            }
        
    }, [user_id])

    const planPerks = [
        {
            text: "Unlimited Free Courses"
        },
        {
            text: "Access to all Live Webinars"
        },
        {
            text: "1st Certificate Free"
        },
        {
            text: "1 Mega-Competition Access"
        },
        {
            text: "Learning Inside WhatsApp"
        },
        {
            text: "1 Placement Support Workshop"
        },
    ]

    //console.log(openModal)

    return (
        <div>
            <Dialog open={openModal} onClose={() => {
                dispatch(welcomeModalDismiss())
                setOpenModal(false)
            }}
                as="div"
                style={{ zIndex: '9999999999' }}
                className="fixed inset-0 z-10 flex md:justify-start justify-center flex-col items-center">
                <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                <Dialog.Title />
                <Dialog.Description />
                <div className='relative bg-white z-10 md:w-2/3 lg:w-1/3 h-auto my-auto w-5/6 rounded-xl flex flex-col justify-start py-4 px-4 items-center md:px-4 md:py-2 text-center shadow-2xl'>
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src='https://assets.learntube.ai/files/8_day_journey/welcomeModal.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1669290611224'
                        transformation={[{
                            "height": "150",
                            "width": "150",
                        }]}
                        className="h-40 w-40"
                    />
                    <h1 className="font-bold text-xl mt-1">Welcome To LearnTube, {user_name?.split(" ")?.[0]}!</h1>
                    <p className="my-1 text-sm">As a welcome gift, we are providing you a free 7 day trial of our best <span className="font-bold">LearnTube Max plan.</span></p>
                    <p className="mt-1 text-sm font-semibold self-start">As part of this trial you get:</p>
                    <div className="w-full grid grid-cols-2 gap-2 my-2">
                        {planPerks.map(item => (
                            <div className="flex justify-start items-center text-xs font-semibold">
                                <FontAwesomeIcon icon={faCheckCircle} className={"mr-2 text-[#2ECC71]"} />
                                <p className="text-left">{item.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm my-1">After the trial you can continue with <span className="font-semibold">Max or move to our Free plan</span> & get free access to all courses.</p>
                    <p className="text-sm my-1">Sounds good? <span className="font-semibold">To unlock free access start learning & complete your first quiz today.</span></p>
                    <button className="bg-gradient-to-r from-[#13A0BD] to-[#086788] border-0 focus:outline-none px-9 py-2 text-white rounded-3xl my-2" onClick={() => {
                        dispatch(welcomeModalDismiss())
                        setOpenModal(false)
                    }}>Start Learning</button>
                    {/* <FontAwesomeIcon icon={faTimes} className={"absolute top-2 right-3 cursor-pointer"} onClick={() => {
                        dispatch(welcomeModalDismiss())
                        setOpenModal(false)
                    }} /> */}
                </div>
            </Dialog>
        </div>
    )
}