const UserCoinStatus = ({ coinsAvailable }) => {
    return (
        <div className='w-full flex justify-end md:mr-5'>
            <span className="flex justify-center">
                <object type="image/svg+xml" data="https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/treasure-new-image__1_-svg.webp?updatedAt=1689581905552" className="h-10 w-10 md:h-10 md:w-10"></object>
                <span className="font-extrabold text-lg text-[#4E4E4E] self-end">{coinsAvailable}</span>
            </span>
        </div>
    );
}

export default UserCoinStatus;