import { useState, useEffect } from 'react';
import { placeHolderData } from './data';
import ShopItemCard from './ShopItemCard';
import UnlockedByUserCard from './UnlockedByUserCard';
import UserCoinStatus from './UserCoinStatus';
import InviteFriends from './InviteFriends';
import { useDispatch, useSelector } from 'react-redux';
import { getUserReferrals } from '../../redux/actions/profileDetails'
import HowToEarnSection from './HowToEarnSection';
import ShareSection from './ShareSection';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { deductCoinsAndClaimReward, getRecentlyClaimedRewards } from '../../redux/actions/marketplace';
import { useConfetti } from '../../hooks/useConfetti';
import { faStore } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import NotEnoughCoinsModal from './NotEnoughCoinsModal';
import UpgradeToProModal from './UpgradeToProModal';
import { getCurrentSubscription } from '../../redux/actions/userSubscription';
import  DynamicMeta from '../../components/DynamicMeta';
const MarketPlace = () => {
    const [viewSection, setViewSection] = useState('unlock-rewards'); //Can be unlock-rewards or how-to-earn
    const [viewMoreClickCount, setViewMoreClickCount] = useState(1);
    const user_id = useSelector(store => store?.profileDetails?.id);
    const email = useSelector(store => store?.profileDetails?.email)
    const referral_id = useSelector(store => store?.profileDetails?.myreferral_id)
    const [referralCode, setReferralCode] = useState(null);
    const [referredUsers, setReferredUsers] = useState([]);
    const last_played_course = useSelector(store => store?.userActivity?.last_played_course ? store?.userActivity?.last_played_course : 22);
    const user_coins = useSelector(store => store?.profileDetails?.user_coins_data?.[0]);
    const [isUnlockRewardOpen, setUnlockRewardIsOpen] = useState(false);
    const [address, setAddress] = useState(null);
    const [comments, setComments] = useState(null);
    const [claimDisabled, setClaimDisabled] = useState(false);
    const [claimRef, confetti] = useConfetti();
    const [claimSuccess, setClaimSuccess] = useState(false);
    const [recentlyClaimedRewards, setRecentlyClaimedRewards] = useState([]);
    const [selectedReward, setSelectedReward] = useState(null);
    const [isNotCoinEnough , setIsNotCoinEnough] = useState(false);
    const [isPro , setIsPro] = useState(false);
    const user_role = useSelector(store=>store?.userSubscription?.user_role);



    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        Mixpanel.track(Constants.Mixpanel.MARKET_PLACE_VISIT, {
            distinct_id: email
        });
        dispatch(getUserReferrals(user_id, successObj => {
            setReferredUsers(successObj);
        }))
        setReferralCode(`https://go.learntube.ai/early-access?courseID=${last_played_course}&referralID=${referral_id}`);
        dispatch(getRecentlyClaimedRewards(res => {
            let transformedData = res.map(claim => {
                //days ago
                let claimDay = new Date(claim.created_at);
                let today = new Date();
                let daysAgo = Math.floor((today.getTime() - claimDay.getTime()) / 1000 / 60 / 60 / 24)//Get days ago

                if (daysAgo > 1) {
                    daysAgo += " days ago";
                } else {
                    daysAgo += " day ago";
                }

                //reward image
                let imageUrl = placeHolderData.find(reward => reward.item_name === claim.reward_name)?.item_img;

                return {
                    itemName: claim?.reward_name,
                    imageUrl: imageUrl,
                    profileImg: claim?.profile_image,
                    username: claim?.name,
                    daysAgo: daysAgo,
                }
            })

            setRecentlyClaimedRewards(transformedData);
            getCurrentSubscription(user_id, (successObj) => { } )

        }))
    }, []);

    const incrementViewMoreClick = (e) => {
        setViewMoreClickCount(viewMoreClickCount + 1);
    }

    const handleUnlockClicks = (e, type, rewardData) => {
        e.stopPropagation();
        switch (type) {
            case 'cancel':
                setUnlockRewardIsOpen(false);
                setSelectedReward(null);
                setComments(null);
                setAddress(null);
                setClaimDisabled(false);
                setClaimSuccess(false);
                break;
            case 'purchase':
                //Sufficient coins and is logged in:
                setClaimSuccess(true);
                dispatch(deductCoinsAndClaimReward({
                    reward_name: rewardData.reward_name,
                    coins_deducted: parseInt(rewardData.coins_deducted),
                    available_coins: parseInt(user_coins?.['available-coins']),
                    address,
                    comments,
                    user_id: user_id
                }, res => {
                    toast.success(`Congratulations! You successfully claimed your free reward - ${rewardData.reward_name} for ${rewardData.coins_deducted} coins`);
                    return;
                }))
            break;
            default:
                break;
        }
    }

    useEffect(() => {
        if (claimSuccess) {
            confetti();
        }
    }, [claimSuccess])

    return (

        <>
            <DynamicMeta
              title={
                'LearnTube Market Place | Earn Coins for Rewards'
              }
              description="Earn coins for free courses, certificates, and gift vouchers. Accelerate your career affordably with LearnTube. Start learning and growing today!"
            />
            <div className='min-h-screen mt-10 md:mx-10 mx-5 md:-mb-5 md:transform md:scale-95'>
            {
                    isNotCoinEnough && <NotEnoughCoinsModal isModalEnabled={isNotCoinEnough} setIsModalEnabled={setIsNotCoinEnough}/>
                    
            }
            {
                    isPro && <UpgradeToProModal isModalEnabled={isPro} setIsModalEnabled={setIsPro}/>
            }
            
                <div className='flex justify-between items-center mb-4 md:mb-8'>
                    <span className='flex items-center justify-start gap-1 w-full md:gap-5'>
                        <FontAwesomeIcon className='hidden md:block' icon={faStore} size="2xl" />
                        <h1 className='md:text-4xl text-lg font-bold flex justify-center'>Market Place</h1>
                    </span>
                    {user_id && <UserCoinStatus coinsAvailable={user_coins?.['available-coins']} />}
                </div>

                {/* Switchable Section */}
                <div className='w-full flex justify-start border-b-2'>
                    <div className='flex gap-3 my-2 '>
                        <button
                            onClick={(e) => setViewSection('unlock-rewards')}
                            className={` p-2 md:p-3 text-sm md:text-2xl font-semibold ${viewSection === 'unlock-rewards' ? 'decoration-[#13D690] underline underline-offset-4 decoration-4 text-black' : ' text-[#A0A0A0]'}`}>
                            Unlock Your Rewards
                        </button>
                        <button
                            onClick={(e) => setViewSection('how-to-earn')}
                            className={`p-2 md:p-3 text-sm md:text-2xl font-semibold ${viewSection === 'how-to-earn' ? 'decoration-[#13D690] underline underline-offset-4 decoration-4 text-black' : ' text-[#A0A0A0]'}`}>
                            How To Earn Coins
                        </button>
                    </div>
                </div>
                <div className='p-3 flex flex-col h-auto justify-center'>
                    {viewSection === 'unlock-rewards' &&
                        <>
                            {/* Marketplace Items */}
                            <div className='grid grid-cols-2 md:grid-cols-5 gap-1 md:gap-4 justify-around items-center '>
                                {placeHolderData.filter((item, idx) => idx < viewMoreClickCount * 5).map((marketItem, idx) => (
                                    <ShopItemCard
                                        key={idx}
                                        onClick={(e) => {
                                            if (!user_id) {
                                                navigate('/login', { replace: true })
                                            } 
                                            else if(user_role === 1 || user_role === 7){
                                                setIsPro(true);
                                            }
                                            else if (parseInt(user_coins?.['available-coins']) < parseInt(marketItem.required_coins)) {  
                                                console.log(marketItem.required_coins)
                                                setIsNotCoinEnough(true);
                                            }
                                            else{
                                            setUnlockRewardIsOpen(true);
                                            }
                                            setSelectedReward({
                                                requiredCoins: marketItem.required_coins,
                                                itemName: marketItem.item_name,
                                                isLocked: marketItem.isLocked,
                                                imageUrl: marketItem.item_img
                                            })
                                        }}
                                        itemName={marketItem.item_name}
                                        imageUrl={marketItem.item_img}
                                        requiredCoins={marketItem.required_coins}
                                        isLocked={marketItem.isLocked}
                                    />
                                ))}
                            </div>
                        </>
                    }
                    {
                        viewSection === 'unlock-rewards' && placeHolderData.filter((item, idx) => idx < viewMoreClickCount * 5).length !== placeHolderData.length &&
                        <button onClick={incrementViewMoreClick} className='mt-3 px-2 md:px-4 md:py-2 bg-gray-200 text-sm font-semibold rounded border-4 border-gray-200 py-1 shadow-md mx-auto md:hover:shadow-xl'>
                            +View More
                        </button>
                    }

                    {
                        viewSection === 'how-to-earn' &&
                        <HowToEarnSection referredFriends={referredUsers} />
                    }
                </div>
                
                {viewSection === 'unlock-rewards' &&
                    <>
                        <h1 className='md:text-3xl text-xl font-bold md:mt-10'>Recently Unlocked</h1>
                        <div className='p-3 flex flex-col justify-center'>
                            <div className='grid grid-cols-2 md:grid-cols-5 gap-1 md:gap-4 justify-around items-center '>
                                {
                                    recentlyClaimedRewards?.map((item, idx) => (
                                        <UnlockedByUserCard
                                            key={idx}
                                            itemName={item.itemName}
                                            imageUrl={item.imageUrl}
                                            username={item.username}
                                            profileImg={item.profileImg}
                                            daysAgo={item.daysAgo}
                                        />
                                    ))
                                }
                            </div>
                        </div>
                        <InviteFriends referralCode={referralCode} />
                        <ShareSection type='horizontal' />
                    </>
                }
            </div>
            {isUnlockRewardOpen ?
                !claimSuccess ?
                    /* Show Reward Modal */
                    <div className='fixed top-0 bg-blue h-screen w-screen flex items-center justify-center z-50 backdrop-blur-md'>
                        <div className='w-[400px] h-[600px] md:w-fit md:h-fit bg-white-100 px-3 py-2 rounded bg-white flex flex-col justify-center items-center mx-5 md:mx-1'>
                            <img className="object-cover md:w-fit md:h-fit" src={selectedReward?.imageUrl} alt='Marketplace Item' />
                            <h1 className="self-center text-xs md:text-xl font-extrabold mb-1 py-3 text-center">{selectedReward?.itemName}</h1>
                            {/* Desktop */}
                            <form className='hidden md:block'>
                                <label className='text-sm' for="addr">*Address</label>
                                <br />
                                <textarea className='resize-none' type="text-area" rows="3" cols="40" onChange={(e) => {
                                    setAddress(e.target.value);
                                }} />
                                <br />
                                <label className='text-sm' for="comments">Comments</label>
                                <br />
                                <textarea className='resize-none' type="text-area" rows="2" cols="40" onChange={(e) => {
                                    setComments(e.target.value);
                                }} />
                            </form>

                            {/* Mobile */}
                            <form className='md:hidden w-[250px] h-[250px] mx-4'>
                                <label className='text-sm' for="addr">*Address</label>
                                <br />
                                <textarea className='resize-none' type="text-area" rows="3" cols="25" onChange={(e) => {
                                    setAddress(e.target.value);
                                }} />
                                <br />
                                <label className='text-sm' for="comments">Comments</label>
                                <br />
                                <textarea className='resize-none' type="text-area" rows="2" cols="25" onChange={(e) => {
                                    setComments(e.target.value);
                                }} />
                            </form>
                            <div className='flex w-full md:self-end mt-2 mx-auto gap-2'>
                                <button onClick={(e) => handleUnlockClicks(e, 'cancel')} className='bg-slate-200 rounded-md font-semibold md:text-xl text-sm p-3 text-gray-600' >Cancel</button>
                                <button
                                    disabled={claimDisabled}
                                    onClick={(e) => {
                                        if (user_id) {
                                            if (address) {
                                                handleUnlockClicks(e, 'purchase', {
                                                    reward_name: selectedReward?.itemName,
                                                    coins_deducted: selectedReward?.requiredCoins,
                                                    address: address,
                                                    comments: comments
                                                });
                                            } else {
                                                toast.error("Address is required.");
                                                return;
                                            }
                                        } else {
                                            navigate('/login', { replace: true });
                                        }
                                    }}
                                    className='bg-[#0041ca] font-bold md:text-xl text-sm p-3 disabled:bg-slate-300 rounded-md'>
                                    <span className='flex flex-row self-start justify-center items-center gap-2 text-yellow-500 font-bold'>
                                        <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-10 md:w-10"></object>
                                        <p className=" text-white">{selectedReward?.requiredCoins} <span className='text-gray-400'>|</span> Claim Free Reward</p>
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                    :
                    /* Congratulations Modal */
                    <div ref={claimRef} className='fixed top-0 bg-blue h-screen w-screen flex flex-col items-center justify-center z-50 backdrop-blur-md bg-white'>
                        <div className='w-fit h-fit bg-white-100 px-3 py-2 rounded bg-white flex flex-col gap-2 items-center'>
                            <object
                                type="image/svg+xml" data="/stocksvgs/ninjaHurray.svg" className="pointer-events-none h-30 w-full md:h-[200px] md:w-[200px] animate-ping-short" aria-label="Back"></object>
                            <h1 className="text-center text-lg md:text-xl font-extrabold mb-1 py-3">Congratulations on unlocking the reward!<br />Our team will be in touch with you within 24-48 hours for the same.</h1>
                            <button onClick={(e) => handleUnlockClicks(e, 'cancel')} className='bg-[#0041ca] w-1/2 font-semibold md:text-xl text-sm p-3 text-white rounded-md' >Unlock More Rewards</button>
                            <button onClick={(e) => navigate('/courses')} className='bg-slate-200 font-semibold w-1/2 md:text-xl text-sm p-3 text-gray-600 rounded-md' >Continue Learning</button>
                        </div>
                    </div>
                :
                null
            }
        </>
    );
}

export default MarketPlace;