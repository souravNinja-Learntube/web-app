import { useDispatch, useSelector } from 'react-redux';
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { faPhone, faUser, faEnvelope, faCoins, faRefresh, faEdit, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { refreshUserCoins, editUserName } from "../../redux/actions/profileDetails";
import WarningModal from "../../components/WarningModal";
import JobEligibilityScore from './EpsComponent';
import CustomAccordion from '../../components/Accordion';



export default function ProfileHeading() {

    const profileDetails = useSelector(store => store?.profileDetails)
    const user_id = useSelector((store) => store?.profileDetails?.id);
    const [isNameEdit, setIsNameEdit] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [userName, setUserName] = useState(profileDetails?.name)
    const [isSpinnerLoading, setIsSpinnerLoading] = useState(false)
    const dispatch = useDispatch()


    function refreshCoinsHandler() {
        setIsSpinnerLoading(true)

        setTimeout(()=> {
            setIsSpinnerLoading(false)
        }, 2000)
        dispatch(refreshUserCoins(profileDetails?.id))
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
        
        <div className='w-full mt-2'>
            <CustomAccordion
                title={"Personal Info"}
            >
                <div className="w-full h-auto mb-3 flex flex-col justify-start items-start rounded p-4 shadow-lg">
                    {/* <h2 className="font-bold text-xl mb-4 text-slate-400">Personal Info</h2> */}
                    <div className="w-full grid md:grid-cols-2 gap-y-4">
                        {/* <div className="flex justify-start items-center relative">
                            <FontAwesomeIcon icon={faUser} />
                            {isNameEdit && !profileDetails.nameEdit ?
                                <>
                                    <input
                                        type="text"
                                        className='h-10 w-3/4 md:w-1/2 mx-2 rounded border-0 border-b-2 border-teal-500 text-sm'
                                        onChange={(e) => setUserName(e.target.value)}
                                        value={userName}
                                    />
                                    {!isLoading ?
                                        <div className="flex gap-1 md:gap-2 text-xs text-white">
                                            <button
                                                type="button"
                                                className="bg-teal-500 hover:bg-teal-600 p-1 md:p-2 rounded disabled:bg-gray-500"
                                                disabled={profileDetails.nameEdit}
                                                onClick={() => setIsModalOpen(true)}
                                            >
                                                Save
                                            </button>
                                            <button
                                                type="button"
                                                className="bg-gray-500 hover:bg-gray-600 p-1 md:p-2 rounded"
                                                onClick={() => setIsNameEdit(false)}
                                            >
                                                Cancel
                                            </button>
                                            <WarningModal
                                                isModalOpen={isModalOpen}
                                                setIsModalOpen={setIsModalOpen}
                                                proceedHandler={handleNameChange}
                                                cancelHandler={() => setIsNameEdit(false)}
                                            />
                                        </div>
                                        :
                                        <p className="text-center text-gray-500 mt-1 md:my-2">
                                            <FontAwesomeIcon icon={faSpinner} spin className="ml-1" size="lg" />
                                        </p>
                                    }
                                </>
                                :
                                <>
                                    <small className="ml-2">{profileDetails.name}</small>
                                    <FontAwesomeIcon
                                        icon={faEdit}
                                        className='ml-3 cursor-pointer'
                                        onClick={() => {
                                            profileDetails.nameEdit && toast.warning('You can only change the name once!')
                                            setIsNameEdit(true)
                                        }}
                                    />
                                </>
                            }
                        </div> */}
                        <div className="flex justify-start items-center">
                            <FontAwesomeIcon icon={faPhone} />
                            <small className="ml-2">{profileDetails['phone-number'].length > 0 ? profileDetails['phone-number'] : "N/A"}</small>
                        </div>
                        <div className="flex justify-start items-center text-ellipsis">
                            <FontAwesomeIcon icon={faEnvelope} />
                            <small className="ml-2 text-ellipsis">{profileDetails.email}</small>
                        </div>
                        {/* <div className="flex justify-start items-center">
                            <FontAwesomeIcon icon={faCoins} />
                            <small className="mx-2">{profileDetails?.user_coins_data?.[0]?.['available-coins']}</small>
                            {isSpinnerLoading ? <FontAwesomeIcon className="cursor-pointer bg-neutral-300 px-1 py-0.5 rounded" icon={faRefresh} spin size={"sm"} /> :
                            <FontAwesomeIcon className="cursor-pointer bg-neutral-300 px-1 py-0.5 rounded" icon={faRefresh} size={"sm"} onClick={refreshCoinsHandler} />
                            }
                        </div> */}
                    </div>
                </div>
                </CustomAccordion>
            <div className='w-full mt-4'>
                <JobEligibilityScore />
            </div>
        </div>
    )
}