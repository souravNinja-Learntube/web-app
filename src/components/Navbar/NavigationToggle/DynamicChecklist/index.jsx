import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faPen } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { checklistActivities } from '../../../../common/constants'
import Spinner from '../../../Spinner'
import Certificate from '../../../../pages/HomePage/assets/certificate.png'
import unlockFreeCourse from '../../../../pages/HomePage/assets/unlockfreecourse.png';
import MilestoneBar from '../../../MilestoneBar';
import MilestoneDialog from '../../../MilestoneBar/MilestoneDialog';
import useWindowSize from '../../../../hooks/useWindowSize';
import { getMilestoneData, postMilestoneData } from '../../../../redux/actions/milestoneBar';



export default function DynamicChecklist({webRef, webinarData}) {

    const [checklistData, setChecklistData] = useState([])
    const [milestone1Data, setMilestone1Data] = useState([])
    const [milestone2Data, setMilestone2Data] = useState([])
    const [milestoneData, setMilestoneData] = useState({});
    const token = useSelector((store) => store?.authentication?.user_token);
    const userCoinActivity = useSelector(store => store?.userActivity?.user_coin_activity)
    const [userGoal, setUserGoal] = useState(milestoneData?.data?.user_milestone?.milestone_goal)
    const [milestone1, setMilestone1] = useState(milestoneData?.data?.milestone_list?.[1]?.is_completed ? 0 : 1)
    const [milestone2, setMilestone2] = useState(milestoneData?.data?.milestone_list?.[2]?.is_completed ? 0 : 1)
    const [milestone3, setMilestone3] = useState(milestoneData?.data?.milestone_list?.[3]?.is_completed ? 0 : 1)
    const [milestone4, setMilestone4] = useState(milestoneData?.data?.milestone_list?.[4]?.is_completed ? 0 : 1)
    const [milestone5, setMilestone5] = useState(milestoneData?.data?.milestone_list?.[5]?.is_completed ? 0 : 1)
    const dispatch = useDispatch()
    const [isOpen, setIsOpen] = useState(false)
    const user_id = useSelector(store => store?.profileDetails?.id)
    const { width } = useWindowSize()

    const milestoneUpdatedData = [
        {
          "milestone": "unlock_first_certificate",
          "milestone_duration": 0
    
        },
        {
          "milestone": "complete_second_mskill",
          "milestone_duration": milestone1
    
        },
        {
          "milestone": "attend_webinar",
          "milestone_duration": milestone2
    
        },
        {
          "milestone": "complete_three_mskill",
          "milestone_duration": milestone3
    
        },
        {
          "milestone": "complete_project",
          "milestone_duration": milestone4
    
        },
        {
          "milestone": "complete_skill",
          "milestone_duration": milestone5
    
        }
    ]

    useEffect(()=>{
        console.log('this is usergoal', userGoal);
    }, [userGoal])

    useEffect(() =>{
        if (user_id){
            dispatch(
                getMilestoneData((successObj)=>{
                    setMilestoneData((prev) => ({...prev, data: successObj?.data}))
            }))
        }
    }, [user_id])

    const handleSubmit = () => {
        dispatch(postMilestoneData(milestoneUpdatedData, userGoal))
        setTimeout( ()=>dispatch(getMilestoneData((successObj)=>{
            setMilestoneData((prev) => ({...prev, data: successObj?.data}))})),2000)
        setUserGoal('')
        setMilestone1(milestoneData?.data?.milestone_list?.[1]?.is_completed ? 0 : 1)
        setMilestone2(milestoneData?.data?.milestone_list?.[2]?.is_completed ? 0 : 1)
        setMilestone3(milestoneData?.data?.milestone_list?.[3]?.is_completed ? 0 : 1)
        setMilestone4(milestoneData?.data?.milestone_list?.[4]?.is_completed ? 0 : 1)
        setMilestone5(milestoneData?.data?.milestone_list?.[5]?.is_completed ? 0 : 1)
        setIsOpen(false)
    }
    


    useEffect(() => {
        if (user_id) {

            
            const myArrayFiltered = userCoinActivity?.filter((el) => {
                return checklistActivities.some((f) => {
                    return f.type === el.activity_type
                });
            });

            const finalArray1 = myArrayFiltered?.map(item => {
                let tempArray = checklistActivities.find(thisitem => thisitem.type === item.activity_type)
                if (tempArray.type === "lesson_started" || tempArray.type === "signup" || tempArray.type === "signin" || tempArray.type === "quiz_completion") {
                    return { ...item, label: tempArray.checklistLabel, image: tempArray.image }
                }
                else {
                    return null;
                }
            })
            

            const finalArray2 = myArrayFiltered?.map(item => {
                let tempArray = checklistActivities?.find(thisitem => thisitem.type === item.activity_type)
                if (tempArray.type === "challenge_accepted" || tempArray.type === "challenge_completed") {

                    return { ...item, label: tempArray.checklistLabel, image: tempArray.image }
                } else {
                    return null;
                }
            })
            

            if (finalArray1?.find(item => item.activity_type === 'signin')?.activity_count > 0) {
                finalArray1?.splice(finalArray1?.findIndex(item => item?.activity_type === 'signup'), 1)
            }
            else if (finalArray1?.find(item => item.activity_type === 'signup')?.activity_count > 0) {
                finalArray1?.splice(finalArray1?.findIndex(item => item?.activity_type === 'signin'), 1)
            }
            else {
                finalArray1?.splice(finalArray1?.findIndex(item => item?.activity_type === 'signup'), 1)
            }

            setMilestone1Data(finalArray1?.filter(item => item))
            setMilestone2Data(finalArray2?.filter(item => item))
            
        }

    }, [userCoinActivity])

    

    function isFirstMileStoneAchieved(checklistData) {
        const data = checklistData?.find(item => item?.activity_type === "quiz_completion")
        return data?.activity_count > 0
    }

    function isSecondMileStoneAchieved(checklistData) {
        const data = checklistData?.find(item => item?.activity_type === "challenge_completed")
        return data?.activity_count > 0
    }


    return (
        (user_id && (!isSecondMileStoneAchieved(milestone2Data) > 0 || !isFirstMileStoneAchieved(milestone1Data) > 0)) ?
        <div className='bg-white rounded md:mt-10 md:py-4 md:pr-4  pl-3 pr-2 flex flex-col justify-center items-center md:w-auto' style={{ boxShadow: '0px 1px 7px rgba(0, 0, 0, 0.25)' }}>
            <p className='font-bold md:text-2xl text-lg text-center text-slate-700 p-2'>Complete These Steps to Get the Certificate</p>
            {milestone1Data?.length > 0 ? <div className="mb-4 md:mt-4 mt-0 bg-white flex justify-center items-center rounded md:w-full">
                {
                    !isFirstMileStoneAchieved(milestone1Data) || width > 946 ?
                        milestone1Data?.length > 0 ?
                            milestone1Data?.map((checklist, idx) =>
                                <div className={`relative flex justify-center items-center w-full`}>
                                    <div className={`flex flex-col justify-start items-center h-[5.5rem] md:h-32 w-full md:w-24 px-1 py-2 relative rounded-lg mr-1`} style={{ zIndex: 1 }}>
                                        <img src={checklist?.image} alt="milestone" className={`w-8 h-8 md:w-16 md:h-16 p-1 md:p-2 rounded-full object-contain  ${checklist?.activity_count > 0 ? 'bg-[#54BB6C]' : 'bg-[#8D8D8D] grayscale'}`} style={{ zIndex: 2 }} />
                                        <p className={`text-supertiny md:text-xs md:font-semibold text-center mt-2  ${checklist?.activity_count > 0 ? 'text-[#0EDF23] line-through' : 'text-gray-400'}`}>{checklist?.label}</p>
                                    </div>
                                    <div className={`w-[100%] h-2 md:h-4 top-6 left-8 ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "md:left-20" : "md:left-28"} md:top-8 ${checklist?.activity_count > 0 ? "bg-gradient-to-r from-[#FDDB65] to-[#E6A500]" : "bg-gray-200"} absolute`}></div>
                                </div>
                            ) :
                            null : null
                }
                {milestone1Data?.length > 0 && <div className={`relative flex justify-center items-center w-full`}>
                    <div className={`flex flex-col justify-start items-center h-[5.5rem] md:h-32 w-full md:w-24 lg:w-32 px-1 py-2 relative rounded-lg mr-1 ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "bg-[#54BB6C]" : 'bg-gray-200'}`} style={{ zIndex: 1 }}>
                        <img src={unlockFreeCourse} alt="milestone" className={`w-10 h-10 md:w-16 md:h-16 p-1 md:p-2 rounded-full object-contain  ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "bg-[#90DFAA]" : 'bg-[#8D8D8D] grayscale'}`} style={{ zIndex: 2 }} />
                        <p className={`text-supertiny md:text-xs md:font-semibold text-center mt-2  ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "text-white" : 'text-gray-400'}`}>Unlocked Free Course</p>
                    </div>
                    <div className={`w-[100%] h-2 md:h-4 top-6 left-8 md:left-20 md:top-8 ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "bg-gradient-to-r from-[#FDDB65] to-[#E6A500]" : "bg-gray-200"} absolute ${isFirstMileStoneAchieved(milestone1Data) > 0 ? "flex" : "hidden"}`}></div>
                </div>}
                {milestone2Data?.length > 0 && isFirstMileStoneAchieved(milestone1Data) > 0 ?
                    milestone2Data?.map((checklist, idx) =>
                        <div className={`relative flex justify-center items-center w-full`}>
                            <div className={`flex flex-col justify-start items-center h-[5.5rem] md:h-32 w-full md:w-24 px-1 py-2 relative rounded-lg mr-1`} style={{ zIndex: 1 }}>
                                <img src={checklist?.image} alt="milestone" className={`w-10 h-10 md:w-16 md:h-16 p-1 md:p-2 rounded-full object-contain  ${checklist?.activity_count > 0 ? 'bg-[#54BB6C]' : 'bg-[#8D8D8D] grayscale'}`} style={{ zIndex: 2 }} />
                                <p className={`text-supertiny md:text-xs md:font-semibold text-center mt-2  ${checklist?.activity_count > 0 ? 'text-[#0EDF23] line-through' : 'text-gray-400'}`}>{checklist?.label}</p>
                            </div>
                            <div className={`w-[100%] h-2 md:h-4 top-6 left-8 md:left-20 md:top-8 ${checklist?.activity_count > 0 ? "bg-gradient-to-r from-[#FDDB65] to-[#E6A500]" : "bg-gray-200"} absolute ${idx === checklistData?.length - 1 ? "hidden" : checklist?.activity_type === "quiz_completion" ? checklist?.activity_count > 0 ? "flex" : "hidden" : "flex"}`}></div>
                        </div>
                    ) :
                    null
                }
                {isFirstMileStoneAchieved(milestone1Data) > 0 && <div className={`relative flex justify-center items-center w-full lg:px-4`}>
                    <div className={`flex flex-col justify-start items-center h-[5.5rem] md:h-32 w-full md:w-24 lg:w-32 px-1 py-2 relative rounded-lg mr-1 ${isSecondMileStoneAchieved(milestone2Data) > 0 ? "bg-[#54BB6C]" : 'bg-gray-200'}`} style={{ zIndex: 1 }}>
                        <img src={Certificate} alt="milestone" className={`w-6 h-6 md:w-16 md:h-16 p-1 md:p-2 rounded-full object-contain  ${isSecondMileStoneAchieved(milestone2Data) > 0 ? "bg-[#90DFAA]" : 'bg-[#8D8D8D] grayscale'}`} style={{ zIndex: 2 }} />
                        <p className={`text-supertiny md:text-xs md:font-semibold text-center mt-2  ${isSecondMileStoneAchieved(milestone2Data) > 0 ? "text-white" : 'text-gray-400'}`}>Earn Certificate For Free</p>
                    </div>
                    {/* <div className={`w-[100%] h-2 md:h-4 top-6 left-8 lg:left-32 md:left-20 md:top-8 ${isSecondMileStoneAchieved(milestone1Data) > 0 ? "bg-gradient-to-r from-[#FDDB65] to-[#E6A500]" : "bg-gray-200"} absolute ${isSecondMileStoneAchieved(milestone1Data) > 0 ? "flex" : "hidden"}`}></div> */}
                </div>}
            </div> :
                <div className='w-full h-20'>
                    <Spinner className={"w-full h-full"} />
                </div>
            }
        </div>
        : 
        <div className='bg-white rounded md:mt-10 md:py-4 md:pr-4  pl-3 pr-2 flex flex-col justify-center items-center md:w-auto' style={{ boxShadow: '0px 1px 7px rgba(0, 0, 0, 0.25)' }}>
        <h2 className='md:text-2xl text-lg text-center font-semibold mt-3'>
            Become {milestoneData?.data?.user_milestone?.milestone_goal ? `${milestoneData?.data?.user_milestone?.milestone_goal}`: '______________'} Job Ready 
            <span>
                <FontAwesomeIcon 
                    icon={faPen} 
                    className='text-lg cursor-pointer ml-2'
                    onClick={()=>setIsOpen(true)}
                />
            </span>
        </h2>
        <MilestoneBar 
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            webRef={webRef}
            webinarData={webinarData}
            milestoneData={milestoneData}
        />
        <MilestoneDialog
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            userGoal={userGoal}
            setUserGoal={setUserGoal}
            milestone1={milestone1}
            milestone2={milestone2}
            milestone3={milestone3}
            milestone4={milestone4}
            milestone5={milestone5}
            setMilestone1={setMilestone1}
            setMilestone2={setMilestone2}
            setMilestone3={setMilestone3}
            setMilestone4={setMilestone4}
            setMilestone5={setMilestone5}
            handleSubmit={handleSubmit}
            milestoneData={milestoneData}
        />
    </div>)
}