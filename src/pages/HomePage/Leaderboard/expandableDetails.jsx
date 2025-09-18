import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import { faCoins } from "@fortawesome/free-solid-svg-icons"
import { useSelector } from "react-redux"
import { faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { IKImage } from "imagekitio-react";

export default function ExpandableDetails({ item , index}) {
    const [open, setOpen] = useState(false)
    const user_id = useSelector(store => store?.profileDetails?.id)

    function rankColor(item) {
        if (item?.user_id == user_id) {
            return '#C7F0FF'
        }
        if (item?.rank == 1) {
            return ' #F59E0B'
        }
        if (item?.rank == 2) {
            return '#AEAEAE'
        }
        if (item?.rank == 3) {
            return '#E78D69'
        }
        return 'transparent'
    }

    console.log('index' , index);
    return (
        <div className="shadow-lg rounded-lg" style={{ border: `solid ${rankColor(item)}`, borderWidth: '4px' }}>
            <div className={`flex relative justify-between items-center w-full px-3 md:px-7 py-3 ${open ? 'rounded-t-lg' : 'rounded-lg'} font-semibold cursor-pointer ${item?.user_id == user_id ? 'bg-[#C7F0FF]' : null}`} onClick={() => setOpen(prev => !prev)}>
                
                <div className="flex justify-start items-center w-2/3">
                    <p className="mr-2 md:mr-6">{item?.rank}</p>
                    {item?.profile_image && item?.profile_image.length > 0 ? <div className="relative"><img src={item?.profile_image} alt="profile image" className="w-10 h-10 rounded-full" width-={'40px'} height={'40px'} />{((index < 3) || (item?.user_role!==1 && item?.user_role !==7 ) ) && <img
              urlEndpoint="https://assets.learntube.ai/files/"
              src={'https://assets.learntube.ai/files/PRICING/img28.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1662191682870'}
              transformation={[
                {
                  height: "160",
                  width: "160",
                },
              ]}
              className="mt-1 mb-3 h-5 absolute left-6 top-5"
            />}</div> : <div className="relative"><FontAwesomeIcon
                        className="mr-1 text-slate-600"
                        size="2x"
                        icon={faUserCircle} />{((index < 3) || (item?.user_role!==1 && item?.user_role !==7 ) ) && <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={'https://assets.learntube.ai/files/PRICING/img28.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1662191682870'}
                        transformation={[
                          {
                            height: "160",
                            width: "160",
                          },
                        ]}
                        className="mt-1 mb-3 h-5 absolute left-4 top-4"
                      />}</div>}
                    <p className="ml-3 text-sm md:text-base break-all flex flex-col">
                        <span>{item.user_id == user_id ? 'You' : item?.name}</span> 
                        <span className="text-xs text-pricing_blue underline font-normal">{item?.enrolled_skills?.[0]?.['skill-name']}</span>
                    </p>
                </div>
                <div className="flex ml-2 w-1/4 justify-between items-center">
                    <p className="">{item?.mskill_count}</p>
                    <p>{item?.lesson_count}</p>
                </div>
            </div>
            {open &&
                <div className="bg-[#EAFAFF] p-3 rounded-b-lg shadow-lg font-semibold">
                    <p>Enrolled Skills:</p>
                    <div className="flex flex-wrap">
                        {item?.enrolled_skills.length > 0 ? item?.enrolled_skills?.map((item, index) => (
                            <div className={`${index % 3 == 0 ? 'bg-[#AEFFD2] text-[#258D54]' : index % 2 == 0 ? 'bg-[#FFE3B4] text-[#B87B15]' : 'bg-[#B0EBFF] text-[#086788]'} p-1 mx-1 my-1 rounded`}>
                                <p className="text-supertiny">{item?.['skill-name']}</p>
                            </div>
                        )) : <p>N/A</p>}
                    </div>
                    <p>Completed Micro-Skills:</p>
                    <div className="flex flex-wrap">
                        {item?.completed_microskills.length > 0 ? item?.completed_microskills?.map((item, index) => (
                            <div className={`${index % 3 == 0 ? 'bg-[#AEFFD2] text-[#258D54]' : index % 2 == 0 ? 'bg-[#FFE3B4] text-[#B87B15]' : 'bg-[#B0EBFF] text-[#086788]'} p-1 mx-2 my-1 rounded`}>
                                <p className="text-supertiny">{item?.['mSkill-name']}</p>
                            </div>
                        )) : <p>N/A</p>}
                    </div>
                    <p>Coins Earned: <span className="text-sm ml-3">{item?.['earned-coins']}</span><FontAwesomeIcon icon={faCoins} className="ml-2 text-yellow-500" /></p>
                </div>}
        </div>
    )
}