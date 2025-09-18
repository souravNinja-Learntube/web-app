import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faFacebookMessenger, faGoogle, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { addSocialActivity, getUserReferrals } from '../../redux/actions/profileDetails'
import { useSearchParams } from 'react-router-dom'
import { syncGoogleContacts } from '../../redux/actions/profileDetails'
import { GOOGLE_CONTACTS_REDIRECT_URI, XANO_GOOGLE_CLIENT_ID } from '../../config/api_config'
import { userActivity } from '../../common/constants';

export default function ShareSection({ type }) {

    const referral_id = useSelector(store => store?.profileDetails?.myreferral_id)
    const [referralCode, setReferralCode] = useState(null)
    const [referredUsers, setReferredUsers] = useState([])
    const [searchParams, setSearchParams] = useSearchParams()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const last_played_course = useSelector(store => store?.userActivity?.last_played_course ? store?.userActivity?.last_played_course : 22)

    const dispatch = useDispatch()

    useEffect(() => {

        dispatch(getUserReferrals(user_id, successObj => {
            setReferredUsers(successObj)
        }))
        setReferralCode(`https://go.learntube.ai/early-access?courseID=${last_played_course}&referralID=${referral_id}`)
    }, [])

    useEffect(() => {
        if (searchParams.get("code")) {
            dispatch(syncGoogleContacts(searchParams.get("code"), GOOGLE_CONTACTS_REDIRECT_URI, successObj => {
                if (successObj.first_time) {
                    toast.success("Successfully Imported Contacts!")
                }
                else {
                    toast.success("Already Imported Contacts")
                }
            }))
        }
    }, [])

    function copyTextHandler(referralCode) {
        navigator.clipboard.writeText(referralCode)
        toast.success("Code Copied To Clipboard!")
    }

    const shareButtons = [

        {
            text: 'Share on LinkedIn',
            icon: faLinkedinIn,
            bgColor: 'bg-blue-500',
            shareableLink: 'https://www.linkedin.com/sharing/share-offsite/?url=',
            points: 1,
            activity: userActivity.SHARE_LINKEDIN
        },
        {
            text: 'Share on Facebook',
            icon: faFacebook,
            bgColor: 'bg-blue-800',
            shareableLink: 'https://www.facebook.com/sharer/sharer.php?u=',
            points: 1,
            activity: userActivity.SHARE_FACEBOOK
        },
        {
            text: "Share on WhatsApp",
            icon: faWhatsapp,
            bgColor: 'bg-green-500',
            shareableLink: 'https://api.whatsapp.com/send?text=',
            points: 1,
            activity: userActivity.SHARE_WHATSAPP
        },
        {
            text: 'Share on Messenger',
            icon: faFacebookMessenger,
            bgColor: 'bg-blue-500',
            shareableLink: 'http://www.facebook.com/dialog/send?app_id=637833910636469&redirect_uri=https://learntube.ai/my-profile/user/referrals&link=',
            points: 1,
            activity: userActivity.SHARE_MESSENGER
        },
    ]

    const responseCallback = async () => {

        window.location.href = `https://accounts.google.com/o/oauth2/auth?response_type=code&access_type=online&client_id=${XANO_GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_CONTACTS_REDIRECT_URI}&state=&scope=https://www.googleapis.com/auth/userinfo.email+https://www.googleapis.com/auth/userinfo.profile+https://www.googleapis.com/auth/contacts.readonly&approval_prompt=auto`

    }

    const addSocialShareActivity = (item) => {
        dispatch(addSocialActivity(user_id, item.activity))
    }

    if (type === 'vertical') {
        return (
            <div className="p-4 shadow-xl rounded-md h-full w-full md:px-10 md:py-10">
                <div className='w-full flex-col flex justify-center gap-2'>
                    {shareButtons.map((item, idx) => (
                        <a key={idx} rel='noreferrer' className={`px-3 py-3 border rounded w-full ${item.bgColor} text-white flex justify-center items-center text-lg font-semibold`} href={`${item?.shareableLink}${encodeURIComponent(referralCode)}`} target="_blank" onClick={() => addSocialShareActivity(item)}>
                            <div>
                                <FontAwesomeIcon icon={item.icon} size="lg" className="mr-2" />{item.text}
                            </div>
                            {/* <div className='bg-white text-black px-3 rounded-lg'>
                                +{item.points}
                            </div> */}
                        </a>
                    ))}
                    <div className={`px-3 py-3 border rounded w-full bg-red-500 text-white flex justify-center items-center text-lg font-semibold cursor-pointer`} onClick={responseCallback}>
                        <div>
                            <FontAwesomeIcon icon={faGoogle} size="lg" className="mr-2" />Invite Google Contacts
                        </div>
                        {/* <div className='bg-white text-black px-3 rounded-lg'>
                            +100
                        </div> */}
                    </div>
                </div>
                <div className='w-full flex justify-evenly items-center my-4'>
                    <textarea name="" id="" cols="1" rows="2" value={referralCode} className="w-10/12 border text-sm py-2 px-2 rounded resize-none"></textarea>
                    <button className='bg-cn_green px-3 py-1 ml-2 md:ml-0 rounded text-white' onClick={() => copyTextHandler(referralCode)}><FontAwesomeIcon icon={faCopy} size="lg" /></button>
                </div>
            </div >
        )
    } else if (type === 'horizontal') {
        return (
            <div className='flex gap-4 justify-center items-center my-5 '>
                {
                    shareButtons.map((item, idx) => (
                        <a rel='noreferrer' key={idx} href={`${item?.shareableLink}${encodeURIComponent(referralCode)}`} target="_blank" onClick={() => addSocialShareActivity(item)}
                            className='rounded-full bg-[#E4F2FF] md:p-6 p-4 flex items-center justify-center text-blue-500'>
                            <FontAwesomeIcon icon={item.icon} size='2xl' />
                        </a>
                    ))
                }
            </div>
        )
    }
}