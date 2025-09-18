import { Dialog } from "@headlessui/react";
import { useEffect } from "react";



const MilestoneDialog = ({isOpen, setIsOpen, userGoal, setUserGoal, milestone1, setMilestone1, milestone2, setMilestone2, milestone3, setMilestone3, milestone4, setMilestone4, milestone5, setMilestone5, handleSubmit, milestoneData}) => {

    useEffect(()=>{
        setUserGoal(milestoneData?.data?.user_milestone?.milestone_goal)
        setMilestone1(milestoneData?.data?.milestone_list?.[1]?.is_completed ? 0 : 1)
        setMilestone2(milestoneData?.data?.milestone_list?.[2]?.is_completed ? 0 : 1)
        setMilestone3(milestoneData?.data?.milestone_list?.[3]?.is_completed ? 0 : 1)
        setMilestone4(milestoneData?.data?.milestone_list?.[4]?.is_completed ? 0 : 1)
        setMilestone5(milestoneData?.data?.milestone_list?.[5]?.is_completed ? 0 : 1)
    }, [milestoneData])
   
  return (
    <Dialog open={isOpen}
        onClose={() =>
        setIsOpen(false)
        }
        as="div"
        style={{ zIndex: '9999999999' }}
        className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start justify-center flex-col items-center"
    >
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
        <Dialog.Title />
        <Dialog.Description />
        {/* md:w-2/3 lg:w-[30rem] md:h-[30rem]  */}
        <div className='bg-white my-auto z-10 
            w-[95%] md:w-[22rem] h-[32.1rem] rounded-2xl flex flex-col justify-between p-4 items-center text-center shadow-2xl'
        >
            <div className="w-full">
                <h2 className="text-xl font-semibold">Customize Your Milestones</h2>
                <div className="flex flex-col items-start w-full mt-6">
                    <label htmlFor="searchbar" className="text-sm font-medium mb-1">What is your goal?</label>
                    <input 
                        type="text" 
                        id="searchbar" 
                        className="w-[100%] h-8 rounded text-xs font-normal bg-[#ECECEC] text-[#858585] border-none focus:outline-0"
                        value={userGoal}
                        placeholder="Example: UX designer, front end developer..."
                        onChange={(e) => setUserGoal(e.target.value)}
                    />
                </div>
                <div className="flex w-full flex-col items-start mt-3">
                    <p className="text-base font-medium">Your Milestones</p>
                    <div className="flex w-full">
                        <div className="flex flex-col items-center ml-1 mt-7 md:mt-6">
                            <div className="w-[12px] h-[12px] bg-[#16E9AC] rounded-full flex justify-center items-center">
                                <div className="w-[8px] h-[8px] bg-[#13B284] rounded-full"></div>
                            </div>
                            <div className="w-[1px] h-[40px] md:h-[43px] bg-[#DADADA]"></div>
                            <div className="w-[12px] h-[12px] bg-[#16E9AC] rounded-full flex justify-center items-center">
                                <div className="w-[8px] h-[8px] bg-[#13B284] rounded-full"></div>
                            </div>
                            <div className="w-[1px] h-[40px]  bg-[#DADADA]"></div>
                            <div className="w-[12px] h-[12px] bg-[#16E9AC] rounded-full flex justify-center items-center">
                                <div className="w-[8px] h-[8px] bg-[#13B284] rounded-full"></div>
                            </div>
                            <div className="w-[1px] h-[40px] md:h-[43px] bg-[#DADADA]"></div>
                            <div className="w-[12px] h-[12px] bg-[#16E9AC] rounded-full flex justify-center items-center">
                                <div className="w-[8px] h-[8px] bg-[#13B284] rounded-full"></div>
                            </div>
                            <div className="w-[1px] h-[50px] bg-[#DADADA]"></div>
                            <div className="w-[12px] h-[12px] bg-[#16E9AC] rounded-full flex justify-center items-center">
                                <div className="w-[8px] h-[8px] bg-[#13B284] rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex flex-col grow ml-2 md:ml-3 mt-1">
                            <div className="flex w-full justify-start items-center p-2">
                                
                                    <div className="w-8 h-8 bg-[#E1F7FF] rounded-full flex justify-center items-center mr-2">
                                        <img src="https://assets.learntube.ai/files/homepage-banner/milestone_1.svg?updatedAt=1682341396517" alt="mountain"  className="w-4 h-4"/>
                                    </div>
                                
                                <p className="text-xs text-left font-medium md:w-[9rem] w-[60%] mr-1">Complete 2nd micro skill</p>
                                <select value={milestone1} disabled={milestoneData?.data?.milestone_list?.[1]?.is_completed} onChange={(e)=>setMilestone1(parseInt(e.target.value))} name="" id="" className="text-[#13B284] disabled:opacity-30 text-xs border-[#13B284] border-2 rounded focus:border-[#13B284] focus:outline-none w-auto">
                                    <option value="1">1 day</option>
                                    <option value="2">2 day</option>
                                    <option value="3">3 day</option>
                                    <option value="4">4 day</option>
                                </select>
                            </div>
                            <div className="flex w-full justify-start items-center p-2">
                                <div className="w-8 h-8 bg-[#E1F7FF] rounded-full flex justify-center items-center mr-2">
                                    <img src="https://assets.learntube.ai/files/homepage-banner/Webinar_3.svg?updatedAt=1682341269156" alt="webinar"  className="w-4 h-4"/>
                                </div>
                                <p className="text-xs text-left font-medium md:w-[9rem] w-[60%] mr-1">Attend a Webinar</p>
                                <div className="">
                                    <select value={milestone2} disabled={milestoneData?.data?.milestone_list?.[2]?.is_completed} onChange={(e)=>setMilestone2(parseInt(e.target.value))} name="" id="" className="text-[#13B284] text-xs border-[#13B284] border-2 rounded focus:border-[#13B284] disabled:opacity-30 focus:outline-none w-[87px]">
                                        <option value="1">1 day</option>
                                        <option value="2">2 day</option>
                                        <option value="3">3 day</option>
                                        <option value="4">4 day</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-start items-center p-2">
                                <div className="w-8 h-8 bg-[#E1F7FF] rounded-full flex justify-center items-center mr-2">
                                    <img src="https://assets.learntube.ai/files/homepage-banner/milestone_1.svg?updatedAt=1682341396517" alt="mountain" className="w-4 h-4"/>
                                </div>
                                <p className="text-xs text-left font-medium md:w-[9rem] w-[60%] mr-1">Complete 3 micro skills</p>
                                <div>
                                    <select value={milestone3} disabled={milestoneData?.data?.milestone_list?.[3]?.is_completed} onChange={(e)=>setMilestone3(parseInt(e.target.value))} name="" id="" className="text-[#13B284] text-xs border-[#13B284] border-2 rounded focus:border-[#13B284] disabled:opacity-30 focus:outline-none">
                                        <option value="1">1 day</option>
                                        <option value="2">2 day</option>
                                        <option value="3">3 day</option>
                                        <option value="4">4 day</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-start items-center border-2 p-2 rounded-md">
                                <div className="w-8 h-8 bg-[#E1F7FF] rounded-full flex justify-center items-center mr-2">
                                    <img src="https://assets.learntube.ai/files/homepage-banner/Project_management_3.svg?updatedAt=1682341221410" alt="project" className="w-4 h-4"/>
                                </div>
                                <p className="text-xs text-left font-medium md:w-[9rem] w-[60%] mr-1">Complete a Project</p>
                                <div className="">
                                    <select value={milestone4} disabled={milestoneData?.data?.milestone_list?.[4]?.is_completed} onChange={(e)=>setMilestone4(parseInt(e.target.value))} name="" id="" className="text-[#13B284] disabled:opacity-30 text-xs border-[#13B284] border-2 rounded focus:border-[#13B284] focus:outline-none">
                                        <option value="1">1 day</option>
                                        <option value="2">2 day</option>
                                        <option value="3">3 day</option>
                                        <option value="4">4 day</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-start items-center mt-2 p-2 border-2 rounded">
                                <div className="w-8 h-8 bg-[#E1F7FF] rounded-full flex justify-center items-center mr-2">
                                    <img src="https://assets.learntube.ai/files/homepage-banner/Skill_1.svg?updatedAt=1682341247283" alt="bulb" className="w-4 h-4"/>
                                </div>
                                <p className="text-xs text-left font-medium md:w-[9rem] w-[60%] mr-1">Complete a Skill</p>
                                <div>
                                    <select value={milestone5} disabled={milestoneData?.data?.milestone_list?.[5]?.is_completed} onChange={(e)=>setMilestone5(parseInt(e.target.value))} name="" id="" className="text-[#13B284] disabled:opacity-30 text-xs border-[#13B284] border-2 rounded focus:border-[#13B284] focus:outline-none">
                                        <option value="1">1 day</option>
                                        <option value="2">2 day</option>
                                        <option value="3">3 day</option>
                                        <option value="4">4 day</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="bg-[#13B284] rounded-md text-white my-4 px-3 py-2 text-base font-bold" onClick={handleSubmit}>Save Milestones</button>
            </div>
        </div>
    </Dialog>
  )
}

export default MilestoneDialog