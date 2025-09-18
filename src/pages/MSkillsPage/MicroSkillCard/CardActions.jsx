import React from 'react'
import { useNavigate } from 'react-router-dom';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Certificate from '../assets/Certificate.svg';

const CardActions = ({ user_token, user_id, mSkill, isHomepage, removeFromWishlist, handleWishlist, wishlist }) => {
    const navigate = useNavigate();

    const getEnrolledCount = () => {
        let count = (mSkill?.enrolled_user_prefix?.toString() + mSkill?.['enrolled_users']?.toString()).split('')

        if (count?.length > 3) {
            count = count?.slice(0, 2)
            count?.push('K')
        }

        return count?.join('')
    }

    return (
        <div className='text-center font-bold mt-3'>
            {Boolean(user_token) && (
                <div>
                    <button
                        title='Add to Wishlist'
                        className={`border-2 shadow-md ${!isHomepage ? 'w-10 h-10 p-1' : 'w-9 h-9 p-0.5'} z-10`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            Array.isArray(wishlist) && wishlist?.includes(mSkill.mskill_slug)
                                ? removeFromWishlist(user_id, mSkill.mskill_slug)
                                : handleWishlist(user_id, mSkill.mskill_slug);
                        }}
                    >
                        <FontAwesomeIcon
                            icon={faHeart}
                            className={`${Array.isArray(wishlist) && wishlist?.includes(mSkill.mskill_slug)
                                ? 'text-red-500 animate-ping-short'
                                : 'text-gray-300'
                                }`}
                            size="xl"
                        />
                    </button>
                    <p className={!isHomepage ? 'my-1' : 'my-[2px]'} style={{ fontSize: !isHomepage ? '7px' : '6px' }}>Wishlist</p>
                </div>
            )}
            <div>
                <button
                    className={`border-2 shadow-md ${!isHomepage ? 'w-10 h-10 p-1' : 'w-9 h-9 p-0.5'} z-10`}
                    title={`${mSkill?.enrolled_user_prefix?.toString() + mSkill['enrolled_users']} Enrolled Users`}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        user_token && navigate(`../${mSkill['course_slug']}/${mSkill['skill_slug']}`)
                    }}
                >
                    <CircularProgressbar
                        value={75}
                        text={getEnrolledCount()}
                        strokeWidth={12}
                        styles={buildStyles({
                            textSize: !isHomepage ? '30px' : '28px',
                            pathTransitionDuration: 0.5,
                            // Colors
                            pathColor: `#68DF5B`,
                            textColor: '#000',
                            trailColor: 'rgb(163 163 163)',
                        })}
                    />
                </button>
                <p className={!isHomepage ? 'my-1' : ''} style={{ fontSize: !isHomepage ? '7px' : '6px' }}>Enrolled</p>
            </div>
            <div>
                <button
                    className={`border-2 shadow-md ${!isHomepage ? 'w-10 h-10 p-1' : 'w-9 h-9 p-0.5'} z-10`}
                    title='Get Free Certificate'
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        user_token && navigate('../my-profile/user/certificates')
                    }}
                >
                    <img src={Certificate} alt="certificate" width="100%" height="100%" />
                </button>
                <p className={!isHomepage ? 'my-1' : 'my-[2px]'} style={{ fontSize: !isHomepage ? '7px' : '6px' }}>Certificate</p>
            </div>
        </div>
    )
}

export default CardActions