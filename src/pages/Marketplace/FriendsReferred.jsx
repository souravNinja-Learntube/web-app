const FriendsReffered = ({ referredFriends }) => {
    return (
        <div className="p-4 shadow-xl rounded-md h-full">
            <h1 className="text-black font-bold text-center text-base md:text-2xl">Friends Referred</h1>
            <p className="text-[#272727] font-medium text-sm my-3 text-center">Friends that you have referred and earned coins for</p>
            {
                referredFriends?.referredUser ?
                    referredFriends?.referredUser?.map((friend, idx) => (
                        <div key={idx} className="flex justify-around shadow-lg rounded-md p-2">
                            <h2 className="font-semibold text-lg">{friend.name}</h2>
                            <span className='flex flex-row justify-center items-center gap-2 text-yellow-500 font-bold'>
                                <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-10 md:w-10"></object>
                                <p className="text-sm text-black">100</p>
                            </span>
                        </div>
                    ))
                    :
                    <span className="w-full h-full flex justify-center text-[#808080] text-sm md:text-lg">No friends referred yet</span>
            }
        </div>
    );
}

export default FriendsReffered;