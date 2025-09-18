import { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { ReactComponent as SkillsIcon } from './assets/skillsIcon.svg'
import { ReactComponent as LearnersIcon } from './assets/learnersIcon.svg'
import { ReactComponent as RatingIcon } from './assets/rating.svg'
import { ReactComponent as HiringPartnersIcon } from './assets/hiringPartners.svg'
import { getCookie, toggleCookie, setCookie } from '../../utils/cookie'
import { useIsInViewport } from '../../hooks/useIsInViewport'
import ShaunEllisPopup from "../../components/ShaunEllisPopup"
import NPSPopup from "../../components/NPSPopup"
import { useLocation } from 'react-router-dom'
import './index.css'

export default function AppHighlights() {
    const highlightRef = useRef()
    const isInViewPort = useIsInViewport(highlightRef)
    const isUserTokenPresent = useSelector(store => store?.authentication?.user_token ? true : false)
    const [openSEPopup, setOpenSEPopup] = useState(false)
    const [openNPSPopup, setOpenNPSPopup] = useState(false)
    const location = useLocation();

    useEffect(() => {
        if (isInViewPort && getCookie('modalShown') !== 'true' && !location.pathname.includes('/verify/certificate')) {
            if (isUserTokenPresent) {
                if (getCookie('toggle') === 'NPS') {
                    setOpenNPSPopup(true)
                    setOpenSEPopup(false)
                    setCookie('modalShown', true)
                    toggleCookie('toggle', 'SE')
                }
                else if (getCookie('toggle') === 'SE' && !location.pathname.includes('/verify/certificate')) {
                    setOpenSEPopup(true)
                    setOpenNPSPopup(false)
                    setCookie('modalShown', true)
                    toggleCookie('toggle', 'NPS')
                }
            }
        }
    }, [isInViewPort])

    return (
        <div className="w-full bg-[#4F94C6] text-white flex justify-between md:justify-evenly items-center p-4 md:rounded-lg mt-9 md:mt-16 appHighlights-box-shadow" ref={highlightRef}>
            <div className="flex flex-col justify-center items-center p-2 h-full md:mt-4">
                <div className='bg-[#E3FCBF] p-3 mb-3 rounded-lg w-16 h-16 md:scale-150 flex justify-center items-center'>
                    <SkillsIcon />
                </div>
                <p className='md:mt-4 md:font-bold'>2358</p>
                <small className='text-xs md:text-sm text-center whitespace-nowrap'>Micro-Skills</small>
            </div>
            <div className="flex flex-col justify-between items-center p-2 h-full md:mt-4">
                <div className='bg-[#F5F1D0] p-3 mb-3 rounded-lg w-16 h-16 md:scale-150 flex justify-center items-center'>
                    <LearnersIcon />
                </div>
                <p className='md:mt-4 md:font-bold'>6,24,962</p>
                <small className='text-xs md:text-sm whitespace-nowrap'>Learners</small>
            </div>
            <div className="flex flex-col justify-between items-center p-2 h-full md:mt-4">
                <div className='bg-[#E0F4F2] p-3 mb-3 rounded-lg w-16 h-16 md:scale-150 flex justify-center items-center'>
                    <RatingIcon />
                </div>
                <p className='md:mt-4 md:font-bold'>4.9/5</p>
                <small className='text-xs md:text-sm'>Ratings</small>
            </div>
            <div className="flex flex-col justify-between items-center p-2 h-full md:mt-4">
                <div className='bg-[#FFEBCC] p-3 mb-3 rounded-lg w-16 h-16 md:scale-150 flex justify-center items-center'>
                    <HiringPartnersIcon />
                </div>
                <p className='md:mt-4 md:font-bold'>967</p>
                <small className='text-xs md:text-sm text-center whitespace-nowrap'>Hiring Partners</small>
            </div>
            <ShaunEllisPopup openSEPopup={openSEPopup} setOpenSEPopup={setOpenSEPopup} />
            <NPSPopup openNPSPopup={openNPSPopup} setOpenNPSPopup={setOpenNPSPopup} />
        </div>
    )
}