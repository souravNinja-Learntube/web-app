const TopBanner = () => {
    return (
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-600 bg-gradient-to-r my-5 flex justify-between py-2 px-4">
            <div>
                <h1 className="text-sm md:text-4xl font-bold text-white text-left leading-normal leading-5 md:w-4/5">Unlock Early Access & <span className="text-teal-500">Earn iPhones & Amazon Vouchers</span> Upto <span className="text-teal-500">&#x20B9; 1 Lakh</span></h1>
                <button className="mt-10 md:mt-40 flex flex-row justify-center items-center bg-[#FFCF52] rounded-lg md:w-36 md:hover:scale-105">
                    <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/unlock.svg?updatedAt=1688368699067`} className="w-5 h-5"></object>
                    <h2 className="text-sm md:text-lg p-2 md:py-3 md:px-4 font-bold">Unlock</h2>
                </button>
            </div>
            <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/leftIphone.svg?updatedAt=1688368699589`} className="w-24 h-36 md:w-80 md:h-80"></object>
        </div>
    );
}

export default TopBanner;