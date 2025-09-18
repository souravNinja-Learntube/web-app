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

export default function ReferralSection() {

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
            bgColor: 'bg-sky-500',
            shareableLink: 'https://www.linkedin.com/sharing/share-offsite/?url=',
            points: 1,
            activity: userActivity.SHARE_LINKEDIN
        },
        {
            text: 'Share on Facebook',
            icon: faFacebook,
            bgColor: 'bg-sky-800',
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
            bgColor: 'bg-sky-500',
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

    return (
        <div className="w-full h-full flex justify-start items-center flex-col my-8">
            <h2 className="md:text-3xl text-2xl font-bold text-slate-600 text-center">Refer Friend, Earn Coins And Learn Together!</h2>
            <h4 className='my-4 text-lg text-slate-600 content-evenly px-2'>Earn coins by inviting your friends to join our mission of providing free learning to the world!</h4>
            <div className='md:w-3/4 w-full flex flex-col justify-center items-center rounded-lg shadow-2xl p-4'>
            
                <h4 className='text-lg font-bold text-slate-600'>Share your unique link to earn points.</h4>

                <div className='w-full flex justify-evenly items-center mt-4 mb-3'>
                    <textarea name="" id="" cols="1" rows="2" value={referralCode} className="w-10/12 border text-sm py-2 px-2 rounded resize-none"></textarea>
                    <button className='bg-cn_green px-3 py-1 rounded text-white' onClick={() => copyTextHandler(referralCode)}><FontAwesomeIcon icon={faCopy} size="lg" /></button>
                </div>

                <div className='w-full md:w-3/4 md:my-1 p-3 flex flex-row text-lg justify-between bg-[#13B284] items-center rounded mb-4'>
                    <p className='font-bold text-white text-lg'>
                        Friends Referred
                    </p>
                    <div className='bg-white text-black font-bold px-3 rounded-lg'>
                        {referredUsers.length}
                    </div>
                    {/* <p className='font-bold text-lg'>{referredUsers.length}</p> */}
                </div>
                
                <div className='md:w-3/4 w-full flex-col flex justify-center'>
                    {shareButtons.map(item => (
                        <a className={`p-3 border rounded w-full ${item.bgColor} text-white md:w-auto md:my-1 my-2 flex justify-between items-center text-lg font-semibold`} href={`${item?.shareableLink}${encodeURIComponent(referralCode)}`} target="_blank" onClick={() => addSocialShareActivity(item)}>
                            <div>
                                <FontAwesomeIcon icon={item.icon} size="lg" className="mr-2" />{item.text}
                            </div>
                            <div className='bg-white text-black px-3 rounded-lg'>
                                +{item.points}
                            </div>
                        </a>
                    ))}
                    <div className={`px-3 py-3 border rounded w-full bg-red-500 text-white md:w-auto md:my-1 my-2 flex justify-between items-center text-lg font-semibold cursor-pointer`} onClick={responseCallback}>
                        <div>
                            <FontAwesomeIcon icon={faGoogle} size="lg" className="mr-2" />Invite Google Contacts
                        </div>
                        <div className='bg-white text-black px-3 rounded-lg'>
                            +100
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}