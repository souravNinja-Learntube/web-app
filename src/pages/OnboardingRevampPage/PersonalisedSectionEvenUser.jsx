import React, { useEffect, useState } from 'react'
import Logo from './Logo'
import ProgressBar from '../ContentPlayerPage/Quiz/ProgressBar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { SET_PERSONALISE_COURSE_SKILL_LEVEL, SET_PERSONALISE_COURSE_USER_INTERESTS } from '../../redux/actions/types'
import { Mixpanel } from "../../config/Mixpanel"
import Constants from '../../common/constants'
import './index.css'

export const options = [
    {
        id: 1,
        skill:'Beginner',
        description: 'Almost 0 knowledge'
    }, 
    {
        id:2,
        skill:'Beginner',
        description: 'Basic understanding'
    }, 
    {
        id:3,
        skill:'Intermediate',
        description: 'Have done some work on it'
    }, 
    {
        id:4,
        skill:'Expert',
        description: 'Work regularly with it'
    }
]

const PersonalisedSectionEvenUser = ({ step, userName, subtitles, titles, handleBack, userInterests }) => {

    const email = useSelector(store => store?.profileDetails?.email)

    const [ skillOptions, setSkillOptions ] = useState(Array(options.length).fill(false))

    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_EVEN_USER_PAGE, {
            distinct_id: email
        })
    }, [])

    const handleSelection = (item, index) => {
        Mixpanel.track(Constants.Mixpanel.NEW_ONBOARDING_PAGE_SKILL_LEVEL_SELECTED, {
            distinct_id: email
        })
        const newArray = [...Array(skillOptions.length).fill(false)]
        newArray[index] = true
        setSkillOptions(newArray)
        dispatch({ type: SET_PERSONALISE_COURSE_SKILL_LEVEL, payload: item })
        dispatch({ type: SET_PERSONALISE_COURSE_USER_INTERESTS, payload: { step, ...userInterests }})
        navigate('/onboarding/loader')
    }

    return (
        <div className='min-h-screen text-white p-4 parent-radial-gradient-background' >
            <div className='bg-white absolute cursor-pointer z-50 w-6 h-6 top-8 left-8 flex justify-center items-center rounded-full' onClick={handleBack}>
                <FontAwesomeIcon icon={faArrowLeft} className='text-lg text-black font-semibold'/>
            </div> 
            <div className='md:w-2/3 mx-auto'>
                <div className='pb-5'>
                    <Logo/>
                    <div className='mt-5'>
                        <h2 className='text-sm md:text-2xl text-center font-semibold'>{titles[step-1]} <span className='text-[#67CDEE]'>{userName?.split(" ")?.[0]}</span></h2>
                        <div className='flex justify-center items-center mt-1'>
                            <div className='w-[46px] mr-2'>
                                <ProgressBar
                                    bgcolor={"#54D15A"}
                                    progress={Math.floor(step) * 16.66}
                                    height={8}
                                />
                            </div>
                            <p className='text-xs md:text-base font-medium text-center'>Step {step}/6: {subtitles[step - 1]}</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className='text-xl font-bold mt-5 mb-3'>What Is Your Current Skill Level?</h2>
                    <div className='grid md:grid-cols-2 md:grid-rows-3 gap-y-2 gap-x-5'>
                        {options?.map((item, index) => (
                            <div key={index} className='bg-[#2D4F71] w-full md:w-full cursor-pointer flex px-2 py-3 rounded-lg items-center' onClick={() => handleSelection(item, index)}>
                                <div className='border-2 border-[#1CB05E] flex justify-center items-center h-5 w-5 rounded-full mr-2'>
                                    {skillOptions[index] ? <div className='bg-[#1CB05E] h-3 w-3 rounded-full'></div> : null}
                                </div>
                                <p className='text-sm flex-1 font-semibold'>{item?.description}</p>
                                <FontAwesomeIcon icon={faChevronRight} className='mr-2'/>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PersonalisedSectionEvenUser