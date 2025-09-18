import ShareSection from "./ShareSection";
import EarnCoins from "./EarnCoins";
import FriendsReffered from "./FriendsReferred";
import HowToEarnIllustration from "./HowToEarnIllustration";
import LeaderBoard from "./LeaderBoard";

const HowToEarnSection = ({ referredFriends }) => {
    return (
        <div className="flex flex-col md:mx-24">
            <HowToEarnIllustration />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                <ShareSection type='vertical' />
                <FriendsReffered referredFriends={referredFriends} />
            </div>
            <h1 className="text-black font-extrabold text-lg md:text-3xl mt-5 md:mb-2 md:mt-10">Earn Coins</h1>
            <p className="text-[#272727] text-xs md:mb-3 md:text-sm">Earn coins by engaging in these activities</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                <EarnCoins />
                <LeaderBoard />
            </div>
        </div>
    );
}

export default HowToEarnSection;