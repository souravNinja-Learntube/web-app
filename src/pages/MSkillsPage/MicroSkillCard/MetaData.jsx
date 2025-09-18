import React from 'react'
import SandClock from '../assets/SandClock.svg';
import Coins from '../assets/Coins.svg';
import Videos from '../assets/Videos.svg';
import PopQuiz from '../assets/PopQuiz.svg';
import ReactStars from 'react-rating-stars-component';

const MetaData = ({ isHomepage, mSkill }) => {
    let mSkillDuration = 0
    let popQuizzes = 0
    mSkill['lesson_data'] && mSkill['lesson_data'].forEach((item) => {
        mSkillDuration += item?.video_duration
        popQuizzes += item?.quizzes
    })

    const getTime = (avgTime) => {
        if (avgTime < 3600) return `${parseInt(avgTime / 60)} min`
        else return `${(avgTime / 3600).toFixed(1)} hrs`
    }

    return (
        <div className='flex-1 mt-5'>
            <h3 className={`${!isHomepage ? 'text-base md:text-lg' : 'text-sm'} font-semibold text-gray-900  line-clamp-1`}>
                {mSkill['mSkill-name']}
            </h3>
            <div className="flex my-3">
                <span className={!isHomepage ? 'text-base' : 'text-sm mt-0.5'}>
                    {parseFloat(mSkill?.average_rating).toFixed(1)}
                    &nbsp;
                </span>
                <ReactStars
                    size={16}
                    // value={4}
                    value={mSkill?.average_rating}
                    edit={false}
                />
                {Boolean(mSkill?.review_count) && (
                    <span className={`${!isHomepage ? 'text-base' : 'text-sm mt-0.5'} text-gray-400`}>
                        ({mSkill.review_count + 12})
                    </span>
                )}
            </div>
            <div className='grid grid-cols-2 align-center'>
                <div className='flex py-2'>
                    <img src={PopQuiz} alt="quiz" height={10} 
                          width={!isHomepage ? '16px' : '14px'} className={!isHomepage ? 'w-4' : 'w-3'} />
                    <span className={`ml-2 ${!isHomepage ? 'text-xs md:text-sm' : 'text-supertiny'}`}>
                        {popQuizzes} Pop Quizes
                    </span>
                </div>
                <div className='flex py-2'>
                    <img src={Videos} alt="videos"  height={10} 
                          width={!isHomepage ? '16px' : '14px'} className={!isHomepage ? 'w-4' : 'w-3'} />
                    <span className={`ml-2 ${!isHomepage ? 'text-xs md:text-sm' : 'text-supertiny'}`}>
                        {mSkill['lesson_data'] && mSkill['lesson_data'].length} Videos
                    </span>
                </div>
                <div className='flex py-2'>
                    <img src={Coins} alt="coins" height={10} 
                          width={!isHomepage ? '16px' : '14px'}  className={!isHomepage ? 'w-4' : 'w-3'} />
                    <span className={`ml-2 ${!isHomepage ? 'text-xs md:text-sm' : 'text-supertiny'}`}>
                        {popQuizzes * 1 + 3} Coins
                    </span>
                </div>
                <div className='flex py-2'>
                    <img src={SandClock} alt="time" height={10} 
                          width={!isHomepage ? '16px' : '14px'}  className={!isHomepage ? 'w-4' : 'w-3'} />
                    <span className={`ml-2 ${!isHomepage ? 'text-xs md:text-sm' : 'text-supertiny'}`}>
                        {getTime(mSkillDuration)}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default MetaData