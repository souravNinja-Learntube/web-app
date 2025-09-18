import React from 'react'
import { faShareNodes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SharePopup from '../../../components/SharePopup'
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const Thumbnail = ({ isHomepage, mSkill, openShareModal, setOpenShareModal }) => {
    return (
        <div className="flex justify-center align-middle bg-gradient-to-r from-[#47C8D6] to-[#b0f4fc] text-gray-700 relative shadow-lg">
            {/* <img
                className={`object-cover shadow-md w-full ${!isHomepage ? 'h-36' : 'h-28'}`}
                src={mSkill['mskill_thumbnail']}
                alt="skill"
            /> */}
             <LazyLoadImage
                src={mSkill['mskill_thumbnail']}
                alt=""
                effect="blur"
                width={'100%'}
                height={230}
                className="w-full shadow-md rounded"
                style={{ display: 'block', objectPosition: 'center', objectFit: 'cover'}}
                placeholderSrc={'/img/skill-small.webp'}
                />
            <FontAwesomeIcon
                icon={faShareNodes}
                className='absolute bg-white hover:bg-slate-200 text-gray-500 -right-[10px] shadow-xl -top-2.5 rounded-full py-[7px] px-2 cursor-pointer border border-gray-300'
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpenShareModal(true);
                }}
                size="lg"
            />
            <SharePopup
                open={openShareModal}
                setOpen={setOpenShareModal}
                customURL={`/${mSkill['course_slug']}/${mSkill['skill_slug']}/${mSkill['mskill_slug']}/${mSkill['first_lesson']}`}
            />
        </div >
    )
}

export default Thumbnail