import React from 'react'
import { Link } from 'react-router-dom';

const CardHeader = ({ mSkill, isHomepage }) => {
    return (
        <Link to={`../${mSkill['course_slug']}/${mSkill['skill_slug']}`}>
            <div className={`bg-green-200 flex justify-between ${!isHomepage ? 'text-xs p-2' : 'text-supertiny p-1'}`}>
                <h3 className='font-bold truncate'>
                    <span>{mSkill['course-name'].replace('Course', '')}</span> /
                    <span> {mSkill['skill-name']}</span>
                </h3>
                <img src={mSkill?.course_icon?.url} alt="Course Icon"  height={window.innerWidth > 758 ? '20px': '16px'} 
                          width={window.innerWidth > 758 ? '20px': '16px'} className={`${!isHomepage ? 'w-5 h-5' : 'w-4 h-4'} self-center`} />
            </div>
        </Link>
    )
}

export default CardHeader