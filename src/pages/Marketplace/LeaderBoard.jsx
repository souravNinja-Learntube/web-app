import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getTopTenLeaderBoard } from "../../redux/actions/marketplace";

const LeaderBoard = () => {
    const dispatch = useDispatch();
    const [topTen, setTopTen] = useState(null);

    useEffect(() => {
        dispatch(getTopTenLeaderBoard(res => {
            setTopTen(res);
        }));
    }, []);

    return (
        <div className="p-4 shadow-xl rounded-md h-full">
            <h1 className="text-black font-bold text-sm md:text-2xl">Leader Board</h1>
            <p className="text-[#272727] text-xs md:text-sm my-3">See who has the highest number of coins</p>
            <div className="flex flex-col justify-center items-center gap-3">
                {
                    topTen?.map((user, idx) => (
                        <div key={idx} className="flex w-full justify-between rounded-md border-2 p-3 md:p-2">
                            <span className="flex justify-center items-center gap-1">
                                <img className="h-5 w-5 md:h-10 md:w-10 rounded-full" src={user?.['profile_image']} alt='img' />
                                <h2 className="text-xs md:text-lg font-semibold">{user?.name}</h2>
                            </span>
                            <span className='flex flex-row justify-center items-center gap-2 text-yellow-500 font-bold'>
                                <object type="image/svg+xml" data={`https://assets.learntube.ai/files/Optimized_folder/marketplace-icons/coins.svg?updatedAt=1688368699188`} className="h-3 w-3 md:h-10 md:w-10"></object>
                                <p className="text-sm text-black">{user?.['earned-coins']}</p>
                            </span>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default LeaderBoard;