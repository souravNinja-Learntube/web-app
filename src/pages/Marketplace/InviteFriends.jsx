import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy } from '@fortawesome/free-solid-svg-icons';

const InviteFriends = ({ referralCode }) => {
    const copyTextHandler = (referralCode) => {
        navigator.clipboard.writeText(referralCode)
        toast.success("Code Copied To Clipboard!")
    }
    return (
        <div className="flex flex-col gap-5 w-full h-full md:mt-10">
            <div className="shadow-md flex justify-between border-2 border-gray-200 p-5">
                <div className="flex flex-col justify-start items-start gap-5">
                    <h1 className="text-[#282828] text-lg md:text-3xl font-bold">Invite your friends</h1>
                    <p className="text-[#888888] text-sm md:text-xl">
                        Enroll for as many Skill-Up courses as you'd like for <span className="font-extrabold">FREE!</span>
                        <br />
                        Invite Now!
                    </p>
                </div>
                <object type="image/svg+xml" data="https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/gift.svg?updatedAt=1688368699121" className="h-12 w-12 md:h-32 md:w-32"></object>
            </div>
            <div className='shadow-md flex justify-evenly items-center border-2 border-gray-200 p-5'>
                <textarea name="" id="" cols="1" value={referralCode} className="w-10/12 border-2 border-[#D0D0D0] text-sm md:text-lg py-2 px-2 rounded resize-none"></textarea>
                <button className='bg-cn_green md:px-3 md:py-2 py-1 px-2 md:ml-0 rounded text-white' onClick={() => copyTextHandler(referralCode)}><FontAwesomeIcon icon={faCopy} size="lg" className='md:text-2xl text-lg'/></button>
            </div>
        </div>
    );
}
 
export default InviteFriends;