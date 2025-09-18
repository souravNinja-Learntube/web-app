import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getLessonData } from '../../redux/actions/contentPayer';
// import { getSkill } from '../../redux/actions/skills';


const MilestonesBar = ({setIsOpen, webRef, webinarData, milestoneData}) => {

    const user_lastPlayedLesson = useSelector(store => store?.profileDetails?.["user-lastPlayed"]);
    const user_lastPlayedFromActivity = useSelector(store => store?.userActivity?.['last_played']);
    const user_id = useSelector(store => store?.profileDetails?.id)
    // const [currentSkill, setCurrentSkill] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(null);
    
    const dispatch = useDispatch()

    const navigate = useNavigate()

    
    const handleCourseClick = () => {
        if (currentLesson) {
            navigate(`/${currentLesson?.["course_slug"]}/${currentLesson?.["skill_slug"]}/${currentLesson?.["mskill_slug"]}/${currentLesson?.["id"]}`)
        }
    }

    // useEffect(() => {
    //     currentLesson && dispatch(
    //         getSkill(
    //             user_id || 0,
    //             currentLesson["skill_slug"],
    //             (data) => {
    //                 setCurrentSkill(data);
    //             }
    //         )
    //     );
    // }, [currentLesson])

    const handleProjectClick = () => {
        if (currentLesson) {
            navigate(`/${currentLesson?.["course_slug"]}/${currentLesson?.["skill_slug"]}`)
        }
    }

    const scrollToWebinar = () => {
        webRef.current.scrollIntoView({ behavior: 'smooth' });
    }

    useEffect(() => {
        dispatch(
            getLessonData(user_lastPlayedFromActivity || user_lastPlayedLesson, (successObj) => {
                setCurrentLesson(successObj);
            }
            ));
    }, [])

    const checkTimeLineOfMilestone = (dueAt) => {
        const time = new Date()
        const remainingTime = dueAt - time.getTime() 
        if ( remainingTime <= 0){
            return -1
        } else {
            const noOfDays = Math.ceil(remainingTime/(1000*24*60*60))
                return noOfDays
        }
    }

    // const truncateText = (text='')=> {
    //     if (text.length < 35) return text
    //     else return (text.slice(0, 35) + '...')
    // }

  return (
    <div className='flex w-full xl:mx-auto lg:w-auto items-start mb-6 gap-14 xl:gap-10 overflow-x-scroll scrollbar-hide mt-3 md:mt-6'>
        <div className='relative flex'>
            <div className='w-[105px] h-[110px] xl:w-[128px] xl:h-[128px] bg-[#54BB6C] p-1 rounded-md flex flex-col justify-start items-center z-[1]'>
                <div className='w-[36px] h-[36px] xl:w-[50px] xl:h-[50px] mt-1'>
                    <img src="https://assets.learntube.ai/files/Content_player/certificate_image.png?updatedAt=1672151241471" alt="certificate icon" className='w-full h-full object-cover'/>
                </div>
                <p className='text-white text-[10px] mt-1 pt-1 font-medium text-center line-through leading-3'>Unlock First Certificate For Free</p>
                <button className='bg-[#F59E0B] w-[6rem] h-[1.25rem] text-[8px] font-medium px-1 mt-2 rounded' onClick={()=>navigate('/my-profile/user/certificates')}>Download Certificate</button>
            </div>
            <div className=' w-full bg-[#EEB927] left-8 md:left-20 top-7 h-3 xl:h-4 absolute'></div>
        </div>
        <div className='relative flex -ml-10 md:-ml-0'>
            <div className='w-[4.5rem] h-[6.5rem] xl:w-[116px] xl:h-[115px] my-1 flex flex-col text-center justify-start z-[1] items-center'>
                <div className={`${!milestoneData?.data?.milestone_list?.[1]?.is_completed ? 'bg-[#B9B9B9]' : 'bg-[#54BB6C]'} w-[50px] h-[50px] xl:w-[58px] xl:h-[58px] flex justify-center items-center rounded-full ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleCourseClick}>
                    <img src="https://assets.learntube.ai/files/homepage-banner/milestone_1.svg?updatedAt=1682341396517" alt="" className={`filter ${!milestoneData?.data?.milestone_list?.[1]?.is_completed ?'grayscale' : ''} w-[65%]`}/>
                </div>
                <p className={`text-[11px] w-[5rem] xl:flex-1 font-semibold ${!milestoneData?.data?.milestone_list?.[1]?.is_completed ? 'text-[#8A929F] underline' : 'text-[#54BB6C] line-through'} leading-[14px] mt-1 mb-0.5 ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleCourseClick}>Complete 2nd Micro skill</p>
                {!milestoneData?.data?.milestone_list?.[1]?.is_completed ?<button className={`border-2 w-[4.25rem] ${(!milestoneData?.data?.milestone_list?.[1]?.data ||checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at) === 1 ) ? 'border-[#F59E0B] text-[#F59E0B]': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at) === -1 ? 'border-[#FF2633] text-[#FF2633]':'border-[#2BBD13] text-[#2BBD13]'} text-[8px] font-semibold  rounded py-0.5`}
                    onClick={()=>setIsOpen(true)}
                >
                    {!milestoneData?.data?.milestone_list?.[1]?.data ? '+ Add Timeline': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at) === -1 ? 'Overdue' : checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at)===1 ? `Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at)} day`:`Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[1]?.data?.due_at)} days`}
                </button> : null}
            </div>
            <div className={`w-[120%] ${(milestoneData?.data?.milestone_list?.[1]?.is_completed && milestoneData?.data?.milestone_list?.[2]?.is_completed) ?'bg-[#EEB927]':'bg-[#D9D9D9]'} left-8 md:left-14 top-7 h-3 xl:h-4 absolute`}></div>
        </div>
        <div className='relative flex -ml-10 md:-ml-0'>
            <div className='w-[4.5rem] h-[6.5rem] xl:w-[116px] xl:h-[115px] my-1 flex flex-col text-center justify-start z-[1] items-center'>
                <div className={`${!milestoneData?.data?.milestone_list?.[2]?.is_completed ? 'bg-[#B9B9B9]' :'bg-[#54BB6C]'} w-[50px] h-[50px] xl:w-[58px] xl:h-[58px] flex justify-center items-center rounded-full ${webinarData ? 'cursor-pointer' : 'cursor-wait'}`} onClick={scrollToWebinar}>
                    <img src="https://assets.learntube.ai/files/homepage-banner/Webinar_3.svg?updatedAt=1682341269156" alt="webinar icon" className={`filter ${!milestoneData?.data?.milestone_list?.[2]?.is_completed ?'grayscale':''} w-2/3`}/>
                </div>
                <p className={`text-[11px] w-[5rem] font-semibold ${!milestoneData?.data?.milestone_list?.[2]?.is_completed ? 'text-[#8A929F] underline' : 'text-[#54BB6C] line-through'} leading-[14px] mt-1 mb-0.5 xl:flex-1 ${webinarData ? 'cursor-pointer' : 'cursor-wait'}`} onClick={scrollToWebinar}>Attend a Webinar</p>
                {!milestoneData?.data?.milestone_list?.[2]?.is_completed ?<button className={`border-2 w-[4.25rem] ${(!milestoneData?.data?.milestone_list?.[2]?.data ||checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at) === 1 ) ? 'border-[#F59E0B] text-[#F59E0B]': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at) === -1 ? 'border-[#FF2633] text-[#FF2633]':'border-[#2BBD13] text-[#2BBD13]'} text-[8px] font-semibold rounded py-0.5`}
                    onClick={()=>setIsOpen(true)}
                >
                    {!milestoneData?.data?.milestone_list?.[2]?.data ? '+ Add Timeline': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at) === -1 ? 'Overdue' : checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at)===1 ? `Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at)} day`:`Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[2]?.data?.due_at)} days`}
                </button> : null}
            </div>
            <div className={`w-[150%] ${(milestoneData?.data?.milestone_list?.[2]?.is_completed && milestoneData?.data?.milestone_list?.[3]?.is_completed) ?'bg-[#EEB927]':'bg-[#D9D9D9]'} left-8 md:left-14 top-7 h-3 xl:h-4 absolute`}></div>
        </div>
        <div className='relative flex -ml-10 md:-ml-0'>
        <div className='flex w-[4.5rem] h-[6.5rem] xl:w-[116px] xl:h-[115px] my-1 flex-col text-center justify-start z-[1] items-center'>
                <div className={`${!milestoneData?.data?.milestone_list?.[3]?.is_completed ?'bg-[#B9B9B9]':'bg-[#54BB6C]'} w-[50px] h-[50px] xl:w-[58px] xl:h-[58px] flex justify-center items-center rounded-full ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleCourseClick}>
                    <img src="https://assets.learntube.ai/files/homepage-banner/milestone_1.svg?updatedAt=1682341396517" alt="mountain" className={`filter ${!milestoneData?.data?.milestone_list?.[3]?.is_completed ? 'grayscale' : ''} w-[65%]`}/>
                </div>
                <p className={`text-[11px] w-[5rem] font-semibold ${!milestoneData?.data?.milestone_list?.[3]?.is_completed ? 'text-[#8A929F] underline' : 'text-[#54BB6C] line-through'} leading-[14px] mt-1 mb-0.5 xl:flex-1 ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleCourseClick}>Complete 3 Micro skills</p>
                {!milestoneData?.data?.milestone_list?.[3]?.is_completed ? <button className={`border-2 w-[4.25rem] ${(!milestoneData?.data?.milestone_list?.[3]?.data ||checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at) === 1 ) ? 'border-[#F59E0B] text-[#F59E0B]': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at) === -1 ? 'border-[#FF2633] text-[#FF2633]':'border-[#2BBD13] text-[#2BBD13]'} text-[8px] font-semibold rounded py-0.5`}
                    onClick={()=>setIsOpen(true)}
                >
                    {!milestoneData?.data?.milestone_list?.[3]?.data ? '+ Add Timeline': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at) === -1 ? 'Overdue' : checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at)===1 ? `Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at)} day`:`Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[3]?.data?.due_at)} days`}
                </button> : null}
            </div>
            <div className={`w-[120%] ${(milestoneData?.data?.milestone_list?.[3]?.is_completed && milestoneData?.data?.milestone_list?.[4]?.is_completed) ?'bg-[#EEB927]':'bg-[#D9D9D9]'} left-8 md:left-12 top-7 h-3 xl:h-4 absolute`}></div>
        </div>
        <div className='relative flex -ml-8 md:-ml-0'>
            <div className={`w-[105px] h-[110px] xl:w-[128px] xl:h-[128px] ${!milestoneData?.data?.milestone_list?.[4]?.is_completed ?'bg-[#DFE1E6]':'bg-[#54BB6C] justify-center'} rounded-lg flex flex-col justify-start items-center p-1 xl:p-2 z-[1]`}>
                <div className={`rounded-full  ${!milestoneData?.data?.milestone_list?.[4]?.is_completed ?'bg-[#B9B9B9]':'bg-[#6BFF8E]'} w-[50px] h-[50px] xl:w-[58px] xl:h-[58px] flex justify-center items-center ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleProjectClick}>
                    <img src="https://assets.learntube.ai/files/homepage-banner/Project_management_3.svg?updatedAt=1682341221410" alt="project" className={`filter ${!milestoneData?.data?.milestone_list?.[4]?.is_completed ? 'grayscale' : ''}`} />
                </div>
                <p className={`${!milestoneData?.data?.milestone_list?.[4]?.is_completed ?'text-[#8A929F] underline' : 'text-[#FFFFFF] line-through pt-2'} text-[11px] text-center font-semibold leading-[14px] my-0.5 xl:flex-1 xl:w-[60%] ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleProjectClick}>Complete a Project</p>
                {!milestoneData?.data?.milestone_list?.[4]?.is_completed ? <button className={`border-2 w-[4.25rem] ${(!milestoneData?.data?.milestone_list?.[4]?.data ||checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at) === 1 ) ? 'border-[#F59E0B] text-[#F59E0B]': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at) === -1 ? 'border-[#FF2633] text-[#FF2633]':'border-[#2BBD13] text-[#2BBD13]'} text-[8px] font-semibold rounded py-0.5`}
                    onClick={()=>setIsOpen(true)}
                >
                    {!milestoneData?.data?.milestone_list?.[4]?.data ? '+ Add Timeline': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at) === -1 ? 'Overdue' : checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at)===1 ? `Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at)} day`:`Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[4]?.data?.due_at)} days`}
                </button> : null}
            </div>
            <div className={`w-full ${(milestoneData?.data?.milestone_list?.[4]?.is_completed && milestoneData?.data?.milestone_list?.[5]?.is_completed) ?'bg-[#EEB927]':'bg-[#D9D9D9]'} left-8 md:left-10 top-7 h-3 xl:h-4 absolute`}></div>
        </div>
        <div className='relative mr-2 -ml-6 md:-ml-0'>
            <div className={`w-[105px] h-[110px] xl:w-[128px] xl:h-[128px] ${!milestoneData?.data?.milestone_list?.[5]?.is_completed ? 'bg-[#DFE1E6]':'bg-[#54BB6C] justify-center'} rounded-lg flex flex-col  items-center justify-between p-1 xl:p-2`}>
                <div className={`rounded-full ${!milestoneData?.data?.milestone_list?.[5]?.is_completed ? 'bg-[#B9B9B9]':'bg-[#6BFF8E]'} w-[45px] h-[45px] xl:w-[58px] xl:h-[58px] flex justify-center items-center ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleProjectClick}>
                    <img src="https://assets.learntube.ai/files/homepage-banner/Skill_1.svg?updatedAt=1682341247283" alt="bulb" className={`filter ${!milestoneData?.data?.milestone_list?.[5]?.is_completed ? 'grayscale' : ''}`}/>
                </div>
                <p className={`${!milestoneData?.data?.milestone_list?.[5]?.is_completed ?'text-[#8A929F] underline' : 'text-[#FFFFFF] line-through pt-2'} text-[11px] text-center font-semibold leading-[14px] my-0.5 xl:flex-1 xl:w-[60%] ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleProjectClick}>Complete a Skill</p>
                {/* <p className={`${!milestoneData?.data?.milestone_list?.[5]?.is_completed ? 'text-[#8A929F] underline flex-1' : 'text-[#FFF] line-through'} text-[8px] text-center font-semibold ${currentSkill?.['skill-name'].length < 21 ? 'my-1' : 'my-0.5'} ${currentLesson ? 'cursor-pointer' : 'cursor-wait'}`} onClick={handleProjectClick}>
                    {truncateText(currentSkill?.['skill-name'])}
                </p> */}
                {!milestoneData?.data?.milestone_list?.[5]?.is_completed ?<button className={`border-2 ${(!milestoneData?.data?.milestone_list?.[5]?.data ||checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at) === 1 ) ? 'border-[#F59E0B] text-[#F59E0B]': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at) === -1 ? 'border-[#FF2633] text-[#FF2633]':'border-[#2BBD13] text-[#2BBD13]'} text-[8px] font-semibold rounded px-1 py-0.5`} onClick={()=>setIsOpen(true)}
                >
                    {!milestoneData?.data?.milestone_list?.[5]?.data ? '+ Add Timeline': checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at) === -1 ? 'Overdue' : checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at)===1 ? `Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at)} day`:`Due in ${checkTimeLineOfMilestone(milestoneData?.data?.milestone_list?.[5]?.data?.due_at)} days`}
                </button> : null}
            </div>
        </div>
    </div>
  )
}

export default MilestonesBar