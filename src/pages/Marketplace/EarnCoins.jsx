import { useNavigate } from "react-router-dom";

const items = [
    {
        type: 'Referring Friends',
        coins: "+25"
    },
    {
        type: 'Completing Quizzes',
        coins: "+1"
    },
    {
        type: 'Invite Google Contacts',
        coins: "+50"
    },
    {
        type: 'Answer User Doubts Correctly',
        coins: "+1"
    },
    {
        type: 'Share Your Certificate',
        coins: "+1"
    },
    {
        type: 'Make Your College Our Partner',
        coins: "+5000"
    },
];

const EarnCoins = () => {
    const navigate = useNavigate();
    return (
        <div className="p-4 shadow-xl rounded-md h-fit">
            <h1 className="text-black font-bold text-lg md:text-2xl">Activities</h1>
            <div className="flex flex-col w-full justify-center items-center">
                {
                    items.map((item, idx) => (
                        <div key={idx} className="flex w-full justify-between py-3 items-center shadow-lg rounded-md p-2">
                            <h2 className="font-semibold md:text-base text-sm">{item.type}</h2>
                            <span className='flex flex-row justify-center items-center gap-2 text-yellow-500 font-bold'>
                                <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-10 md:w-10"></object>
                                <p className="text-sm text-black">{item.coins}</p>
                            </span>
                        </div>
                    ))
                }
            </div>
            <div className="flex flex-col gap-2 md:gap-4 w-full my-4">
                <button
                    onClick={(e) => {
                        navigate('/pricing?type=coin')    
                    }}
                    className="bg-[#F69F38] flex justify-center items-center p-3 rounded-lg">
                    <span className="flex justify-center items-center gap-2 text-sm md:text-xl font-semibold">
                        <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-8 md:w-8"></object>
                        <h2>Buy Coins</h2>
                    </span>
                </button>
                <button onClick={(e) => {
                     navigate('/pricing') 
                }} className="bg-[#FBD823] flex justify-center items-center p-3 rounded-lg">
                    <span className="flex justify-center items-center gap-2 text-sm md:text-xl font-semibold">
                    <img
                            className="md:h-8 md:w-8 rounded-full"
                            alt="upgrade icon"
                            src="https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860"
                        />
                        <h2>Upgrade To Unlimited Plan</h2>
                    </span>
                </button>
            </div>
        </div>);
}

export default EarnCoins;