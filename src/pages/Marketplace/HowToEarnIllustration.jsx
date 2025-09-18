const HowToEarnIllustration = () => {
    return (
        <div className="w-full flex justify-center md:justify-between items-start  my-2 md:my-5">
            <div className="flex flex-col justify-center items-center md:gap-1 rounded-xl">
                <div className="md:w-36 md:h-36 w-16 h-16 shadow-xl flex justify-center items-center">
                    <img className="md:w-24 md:h-24 h-12 w-12" src='https://assets.learntube.ai/files/Marketplace-Dummy/invitation_card.jpg?ik-sdk-version=javascript-1.4.3' alt='mail' />
                </div>
                <div className="text-center mt-2">
                    <h1 className="text-sm md:text-xl font-bold text-[#0B4F3F] mb-1">Send Invitation</h1>
                    <p className="text-[#929292] text-xs font-medium md:text-sm md:w-36 w-20">Send your referral to your friends and tell them how he can learn from LearnTube</p>
                </div>
            </div>
            <div className="self-start mt-8 md:mt-20 border-t-2 border-dashed h-2 w-full text-[#888888] "></div>
            <div className="flex flex-col justify-center items-center md:gap-1 rounded-xl">
                <div className="md:w-36 md:h-36 w-16 h-16 shadow-xl flex justify-center items-center">
                    <img className="md:w-24 md:h-24 h-12 w-12" src='https://assets.learntube.ai/files/Marketplace-Dummy/sign_up.jpg?ik-sdk-version=javascript-1.4.3' alt='mail' />
                </div>
                <div className="text-center mt-2">
                    <h1 className="text-sm md:text-xl mb-1 font-bold text-[#0B4F3F]">Registration</h1>
                    <p className="text-[#929292] text-xs font-medium  md:text-sm md:w-36 w-20">Let them register to learntube using your referral link and enroll in any course</p>
                </div>
            </div>
            <div className="self-start mt-8 md:mt-20 border-t-2 border-dashed h-2 w-full text-[#888888]"></div>
            <div className="flex flex-col justify-center items-center md:gap-1 rounded-xl">
                <div className="md:w-36 md:h-36 w-16 h-16 shadow-xl flex justify-center items-center">
                    <img className="md:w-24 md:h-24 h-12 w-12" src='https://assets.learntube.ai/files/Marketplace-Dummy/businessman.jpg?ik-sdk-version=javascript-1.4.3' alt='mail' />
                </div>
                <div className="text-center mt-2">
                    <h1 className="text-sm md:text-xl mb-1 font-bold text-[#0B4F3F]">Earn Coins</h1>
                    <p className="text-[#929292] text-xs font-medium md:text-sm md:w-36 w-20">You and your friends get 200 coins free!</p>
                </div>
            </div>
        </div>
    );
}

export default HowToEarnIllustration;