const UnlockedByUserCard = ({ itemName, username, daysAgo, imageUrl, profileImg }) => {
    return (
        <div className="flex flex-col justify-start gap-4 p-4 cursor-pointer md:hover:shadow-lg bg-gray-50">
            <img className="h-16 w-full md:h-36" src={imageUrl} alt='user image url' />
            <h1 className="text-sm md:text-xl font-semibold mb-1">{itemName}</h1>
            <span className='flex flex-row self-start justify-center items-center gap-2 font-bold'>
                {profileImg !== "" ?
                    <img className="h-8 w-8 rounded-full" src={profileImg} alt='Recently unlocked' />
                    :
                    <div className="h-8 w-8 rounded-full flex justify-center items-center bg-orange-500">
                        <span className="text-xs">{username.split("")[0][0]}</span>
                    </div>
                }
                <h2 className="text-xs md:text-lg font-bold">{username}</h2>
            </span>
            <span className="text-[#898989] text-xs text-right italic shadow-md md:shadow-none pb-1">{daysAgo}</span>
        </div>
    );
}

export default UnlockedByUserCard;