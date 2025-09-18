import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { editUserBio } from '../../redux/actions/profileDetails';
import { Link, useLocation } from 'react-router-dom';
import { faBook, faCertificate, faChartBar, faIdBadge, faUser, faCoins, faEdit, faCamera, faSpinner, faRefresh, faFire } from '@fortawesome/free-solid-svg-icons';
import Walkthrough from '../../components/Walkthrough';
import { profilePageWalkthrough, profilePageMobileWalkthrough } from '../../components/Walkthrough/WalkthroughData';
import { editWalkthrough, editUserprofileImage } from "../../redux/actions/profileDetails";
import './slider.css';
import { toast } from 'react-toastify';
import { refreshUserCoins, editUserName } from "../../redux/actions/profileDetails";
import WarningModal from "../../components/WarningModal";
import useWindowSize from '../../hooks/useWindowSize';
import {
    faUserCircle,
} from '@fortawesome/free-solid-svg-icons';
import DeletionModal from './DeletionModal';

export default function ProfileSidebar() {

    const [bioEdit, setBioEdit] = useState(false)
    const [currentActive, setCurrentActive] = useState(0)
    const [isEditImage, setIsEditImage] = useState(false)
    const [image, setImage] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const profileDetails = useSelector(store => store?.profileDetails)
    const walkthrough = useSelector(store => store?.profileDetails?.walkthrough)
    const user_id = useSelector((store) => store?.profileDetails?.id);
    const [isNameEdit, setIsNameEdit] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [userName, setUserName] = useState(profileDetails?.name)
    const [isSpinnerLoading, setIsSpinnerLoading] = useState(false)
    const [currentBioData, setCurrentBioData] = useState(profileDetails?.bio)
    const { width } = useWindowSize()
    const dispatch = useDispatch()
    const location = useLocation()
    const walkthroughData = useSelector(store=> store?.profileDetails?.walkthrough);
    const [openDeletionModal , setOpenDeletionModal] = useState(false);

    function refreshCoinsHandler() {
        setIsSpinnerLoading(true)
    
        setTimeout(()=> {
            setIsSpinnerLoading(false)
        }, 2000)
        dispatch(refreshUserCoins(profileDetails?.id))
    }

    function editBioHandler() {
        dispatch(editUserBio(currentBioData, profileDetails?.id, successObj => {
          setBioEdit(false)
        }))
    }

    const navigation = [
        {
          name: 'Profile',
          to: './',
          icon: faUser,
          reactourClassname: "reactour-profile-main"
        },
        {
          name: 'My Certificates',
          to: './certificates',
          icon: faCertificate,
          reactourClassname: "reactour-profile-certificates"
        },
        {
            name: 'My Personalised Courses',
            to: './personalize',
            icon: faFire,
            reactourClassname: "reactour-personalize"
          },
        {
          name: 'My Analytics',
          to: './user-analytics',
          icon: faChartBar,
          reactourClassname: "reactour-profile-analytics"
        },
        {
          name: 'My Learning',
          to: './learnings',
          icon: faBook,
          reactourClassname: "reactour-profile-learning"
        },
        {
          name: 'My Referrals',
          to: './referrals',
          icon: faIdBadge,
          reactourClassname: "reactour-profile-refer"
        },
    ];

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ');
    }

    const walkthroughHandler = (user_id, walkthroughObj) => {
        dispatch(editWalkthrough(user_id, walkthroughObj))
    }

    useEffect(() => {
        navigation.forEach(((item, idx) => {
          if (window.location.pathname.includes(item.to.split('/')[1]))
            setCurrentActive(idx)
        }))
    }, [location])

    const handleImageChange = () => {
        const formData = new FormData();
        formData.set('image', image)
        formData.set('user_id', user_id)
        setIsLoading(true)
        dispatch(editUserprofileImage(formData, () => {
          setIsEditImage(false)
          setImage(false)
          setIsLoading(false)
        }))
    }

    const handleNameChange = () => {
        setIsLoading(true)
        dispatch(editUserName(userName, user_id, (successObj) => {
            setIsNameEdit(false)
            setUserName(successObj?.name)
            setIsLoading(false)
        }))
    }

    return (
        <div className="w-full p-3 md:py-1.5 md:px-3 overflow-y-auto flex flex-col justify-start items-center bg-[#3EB7C5] text-white rounded-b-xl md:rounded-none md:h-full overflow-x-hidden">
            <div className='text-[10px] md:text-sm cursor-pointer font-semibold underline self-start mt-1' onClick={(e)=> setOpenDeletionModal(true)} >Delete Account</div>
            <div className='w-full flex flex-col justify-center items-center'>
                <div className='w-full flex flex-col justify-center items-center relative'>
                    <div className="text-xs md:text-lg flex absolute top-0 -right-2 -mt-3 md:-mt-6">
                        <FontAwesomeIcon 
                            icon={faCoins}
                            className='md:mt-1 mr-1 md:mr-0.5 md:text-xl'
                        />
                        <p className='md:text-2xl text-base -mt-1.5 md:mt-0 font-semibold'>{profileDetails?.user_coins_data?.[0]?.['available-coins']}</p>
                        {isSpinnerLoading ? 
                            <FontAwesomeIcon className="cursor-pointer -mt-1 md:mt-1.5 md:ml-1 ml-1 px-1 py-0.5 text-sm md:text-lg" icon={faRefresh} spin size={"sm"} /> :
                                <div className='group relative'>
                                    <FontAwesomeIcon className="cursor-pointer -mt-1 md:mt-1.5 px-1 ml-1 md:ml-1 py-0.5 text-sm m:text-lg" icon={faRefresh} size={"sm"} onClick={refreshCoinsHandler} />
                                    <div className='absolute z-10 opacity-0 group-hover:opacity-100 w-24 left-8 text-white text-supertiny bottom-2'>
                                        <p>Click to refresh coins</p>
                                    </div>
                                </div>}
                    </div>
                    <div className=" relative md:mt-5 lg:mt-1.5">
                        {!isEditImage ?
                            <div className='flex items-end'>
                                {profileDetails.profile_image ?
                                    <div className='image w-12 h-12 sm:w-20 sm:h-20 rounded-full md:border-4 border-2 border-white md:w-32 md:h-32'>
                                        <img
                                            src={profileDetails.profile_image}
                                            height={window.innerWidth > 758 ? '128px': '40px'} 
                                            width={window.innerWidth > 758 ? '128px': '40px'}
                                            alt="profile image"
                                            className="w-full h-full rounded-full object-cover"/>
                                    </div> : 
                                    <FontAwesomeIcon icon={faUserCircle}
                                        className='text-5xl md:text-[8rem] text-slate-600 md:-ml-1 md:-mt-0 -ml-0.5 -mt-0.5 border-2 md:border-4 rounded-full'
                                    />}
                                <span 
                                    className="text-center text-gray-500 text-supertiny md:text-xs font-semibold cursor-pointer underline md:-ml-4"
                                    onClick={() => setIsEditImage(!isEditImage)}
                                >
                                    <FontAwesomeIcon icon={faEdit} className="md:text-base" size="md" />
                                </span>
                                
                            </div>:
                            <>
                                {!image ?
                                    <div className='flex flex-col items-center'>
                                        <div className="image w-12 h-12 sm:w-20 sm:h-20   md:w-32 md:h-32 bg-black opacity-50 flex flex-col items-center justify-center relative">
                                            <input
                                                type="file"
                                                name="image"
                                                accept="image/*"
                                                id="profile-img"
                                                className="cursor-pointer opacity-0"
                                                onChange={e => setImage(e.target.files[0])}
                                            />
                                            <label htmlFor='profile-img' className="cursor-pointer flex flex-col items-center absolute justify-center w-full h-full rounded-full border-2 border-white md:border-4">
                                                <FontAwesomeIcon icon={faCamera} className='text-xs md:text-3xl' />
                                                <p className='text-[6px] md:text-xs'>Select Image</p>
                                            </label>
                                        </div>
                                    </div>
                                :
                                <img src={URL.createObjectURL(image)}  height={window.innerWidth > 758 ? '128px': '40px'} width={window.innerWidth > 758 ? '128px': '40px'} alt="profile" className='w-12 h-12 sm:w-20 sm:h-20 md:w-32 md:h-32 rounded-full object-cover' />}
                            </>}
                    </div>
                    {isEditImage ?
                    !isLoading ? <div className='text-gray-700 text-supertiny md:text-sm flex gap-0.5 md:gap-2 justify-center mt-2'>
                        <button
                            type="button"
                            className="bg-gray-200 disabled:bg-gray-400 rounded w-12 h-4 md:w-20 md:h-7"
                            disabled={!image}
                            onClick={() => handleImageChange()}
                        >
                            Upload
                        </button>
                        <button
                            type="button"
                            className="bg-gray-200 rounded w-12 h-4 md:w-20 md:h-7"
                            onClick={() => {
                                setIsEditImage(!isEditImage)
                                setImage(null)
                            }}
                        >
                            Cancel
                        </button>
                    </div> : 
                    <p className="text-center text-gray-500 text-supertiny md:text-sm font-semibold mt-1 md:my-2">
                        Saving changes...
                        <FontAwesomeIcon icon={faSpinner} spin className="ml-1" size="md" />
                    </p>:null}
                </div>
                <div className="flex flex-col items-center w-full py-1 md:py-1.5">
                    <div className='flex'>
                        <h2 className="font-bold sm:text-xl text-base md:text-2xl">
                            {profileDetails.name}
                        </h2>
                        {!isNameEdit && <FontAwesomeIcon
                            icon={faEdit}
                            className='ml-2 mt-1 md:mt-2 cursor-pointer md:text-lg text-xs'
                            onClick={() => {
                                profileDetails.nameEdit && toast.warning('You can only change the name once!')
                                setIsNameEdit(true)
                            }}
                        />}
                    </div>
                    {isNameEdit && !profileDetails.nameEdit ?
                        <div className='flex flex-col items-center justify-center'>
                            <input
                                type="text"
                                className='h-10 w-[90%] md:w-3/4 mx-2 rounded border-0 border-b-2 border-teal-500 text-sm text-black'
                                onChange={(e) => setUserName(e.target.value)}
                                value={userName}
                            />
                            {!isLoading ?
                                <div className="flex gap-1 md:gap-2 text-xs text-white">
                                    <button
                                        type="button"
                                        className="bg-teal-700 hover:bg-teal-900 py-1 px-3 md:py-2 md:px-5 rounded disabled:bg-gray-500 my-2 mr-1"
                                        disabled={profileDetails.nameEdit}
                                        onClick={() => setIsModalOpen(true)}
                                    >Save</button>
                                    <button
                                        type="button"
                                        className="bg-gray-500 hover:bg-gray-600 py-1 px-2 md:py-2 md:px-5 rounded my-2"
                                        onClick={() => setIsNameEdit(false)}
                                    >Cancel</button>
                                    <WarningModal
                                        isModalOpen={isModalOpen}
                                        setIsModalOpen={setIsModalOpen}
                                        proceedHandler={handleNameChange}
                                        cancelHandler={() => setIsNameEdit(false)}
                                    />
                                </div> :
                                <span className="text-center text-gray-500 mt-1 md:my-2">
                                    <FontAwesomeIcon icon={faSpinner} spin className="ml-1" size="lg"/>
                                </span>}
                        </div>:null}
                </div>
            </div>
           <div className="flex flex-col border-r w-full border-gray-200 pb-4 bg-white rounded">
                <div className="mt-5 flex-grow flex flex-col">
                    <nav
                        className="flex px-2 bg-white md:space-y-1 -z-99999 flex-row md:flex-col overflow-x-auto md:flex-1"
                        aria-label="Sidebar"
                    >
                        {navigation.map((item, idx) => (
                            <Link
                                key={item.name}
                                to={item.to}
                                className={classNames(
                                currentActive === idx
                                    ? 'bg-gray-100 text-gray-900'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                                `group flex items-center px-2 py-2 text-sm font-medium md:flex-row md:text-left text-center flex-col rounded-md ${item.reactourClassname}`
                                )}
                                onClick={() => setCurrentActive(idx)}
                            >
                                <FontAwesomeIcon icon={item?.icon} className="mx-2" size='lg' />
                                <span className="flex-1 md:text-base text-supertiny ">{item.name}</span>
                            </Link>))}
                    </nav>
                </div>
            </div>
            <div className="w-full flex text-black md:text-base text-xs mt-[1rem] mb-[0.5rem] flex-col justify-start items-start p-3 font-semibold bg-white rounded">
                <div className="text-slate-400 flex justify-between items-center mb-2">
                    <h2 className="mr-4">About Me</h2>
                    <FontAwesomeIcon
                        icon={faPenToSquare}
                        onClick={() => setBioEdit(!bioEdit)}
                        className='cursor-pointer'
                    />
                </div>
                <textarea
                    rows="2"
                    disabled={!bioEdit}
                    className={`${bioEdit ? 'bg-slate-100' : 'bg-white'
                    } resize-none w-full px-2 rounded italic min-h-3`}
                    value={currentBioData}
                    onChange={(e) => setCurrentBioData(e.target.value)}
                ></textarea>
                {bioEdit && (
                    <button
                        className="bg-yellow-500 self-center mt-3 py-0.5 px-2 font-semibold text-white rounded"
                        onClick={editBioHandler}
                    >
                        Save
                    </button>)
                }
            </div>
            {!(walkthrough?.profile_walkthrough) && <Walkthrough tourOpen={true} steps={width < 768 ? profilePageMobileWalkthrough : profilePageWalkthrough} onCloseFunction={[() => walkthroughHandler(profileDetails?.id, { ...walkthroughData , profile_walkthrough: true })]} />}
            {openDeletionModal && <DeletionModal isModalEnabled={openDeletionModal} setIsModalEnabled={setOpenDeletionModal}/>}
    </div>
    )
}