import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";

const ShopItemCard = ({ itemName, imageUrl, requiredCoins, isLocked, onClick }) => {
    return (
        <div onClick={onClick} className="flex grow flex-col w-full h-full md:hover:border-teal-600 p-4 gap-2 cursor-pointer md:hover:shadow-lg bg-gray-50">
            <img className="h-16 w-full md:h-40" src={imageUrl} alt='Marketplace Item' />
            <h1 className="text-xs md:text-lg font-semibold mb-1">{itemName}</h1>
            <span className='flex flex-row grow self-start justify-center items-center gap-2 text-yellow-500 font-bold'>
                <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-10 md:w-10"></object>
                <p className="text-sm text-black">{requiredCoins}</p>
            </span>
            <span className="flex flex-row justify-center p-2 rounded-md items-center gap-2 text-black font-bold bg-[#F69F38] md:hover:bg-yellow-400">
                <FontAwesomeIcon icon={faLock} />
                {isLocked && <h4 onClick={onClick} className="text-supertiny md:text-lg font-semibold">Unlock</h4>}
            </span>
        </div>
    );
}

export default ShopItemCard;