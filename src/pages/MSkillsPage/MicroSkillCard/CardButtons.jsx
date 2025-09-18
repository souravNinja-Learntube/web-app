import { Dialog } from "@headlessui/react";
import { IKImage } from "imagekitio-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCustomCourse } from "../../../redux/actions/personalize";

const CardButtons = ({
  user_id,
  isEnrolled,
  handleMskillEnroll,
  isEnrollLoader,
  handleExploreClick,
  openModal,
  setOpenModal,
  setSelectedMskill,
  mSkill,
  isBeta,
  setCourseDetails,
  setOpenBetaModal,
  setSlicedOutComes,
  isBetaUnlocked,
  skill,
  setSelectedSkill
}) => {
  const name = useSelector((store) => store?.profileDetails?.name);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const email = useSelector((store) => store?.profileDetails?.email);
  const dispatch = useDispatch();


  return (
    <>
      {user_id ? (
        <button
          className="mr-1 w-full rounded-lg bg-orange-400 py-2 px-4 text-base font-medium text-white shadow hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-400"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            //handleMskillEnroll();
            setSelectedMskill(mSkill);
            setSelectedSkill(mSkill?.skill_slug);

            if (
              isBeta &&
              !isBetaUnlocked &&
              user_role != 4 &&
              user_role != 6 && user_role!=2 && user_role!=3
            ) {
              //dispatch(fetchUnqiueUserUUID(name , email, phone_number ,title, (successObj)=>{
              setOpenBetaModal(true);
              dispatch(
                getCustomCourse(
                  name,
                  email,
                  phone_number,
                  skill?.['skill-name'],
                  (successObj) => {
                    setCourseDetails({
                      ...successObj,
                      title: skill?.['skill-name'],
                      type: "skill",
                    });
                    const subarrays = [];
    
                    for (let i = 0; i < successObj?.outcome?.length; i += 3) {
                      subarrays.push(successObj?.outcome?.slice(i, i + 2));
                    }
    
                    setSlicedOutComes(subarrays);
                  },
                  (errorObj) => {}
                )
              );
              // }, (errorObj)=>{}))
            } else {
              console.log('called' , skill)
              setOpenModal({
                value: true,
                name: skill?.['skill-name'],
                type: "skill",
              });
            }
            
            // navigate('/login');
          }}
          disabled={isEnrolled || (isBeta && isBetaUnlocked)}
        >
          {isBeta
                      ? isBetaUnlocked || isEnrolled 
                        ? "Enrolled"
                        : user_role != 4 && user_role != 6  && user_role!=2 && user_role!=3
                        ? "Unlock"
                        : "Enroll"
                      : isEnrolled 
                      ? "Enrolled"
                      : "Enroll"}
        
        </button>
      ) : (
        <button
          className="mr-1 mt-1 w-full rounded-lg border-2 border-teal-600 py-2 px-2 text-base font-medium shadow hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-200 disabled:bg-slate-300 md:text-base"
          //onClick={handleExploreClick}
        >
          Explore Micro Skill
        </button>
      )}
      {/* {openModal && 
          <Dialog
          open={openModal}
          onClose={() =>{}}
          as="div"
          style={{ zIndex: "9999999999" }}
          className="fixed inset-0 z-[9999999] flex flex-col items-center justify-center overflow-y-scroll md:justify-start my-auto md:mt-2"
        >
          <Dialog.Overlay className="fixed inset-0  bg-black opacity-[100%]" />
          <Dialog.Title />
          <Dialog.Description />
          <div className="z-10 relative flex my-auto md:w-[35%] text-center overflow-y-scroll w-[95%] flex-col items-center justify-start rounded-2xl bg-white py-4 md:py-6 px-4 md:px-10  leading-tight shadow-2xl ">
            <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src="https://assets.learntube.ai/files/skill_page/Group%2010103.svg?updatedAt=1707726719188"
                className=""
                transformation={[
                  {
                    height: "50",
                    width: "50",
                  },
                ]}
              />
            <div className='text-[20px] md:text-[24px] font-bold mt-2 md:mt-4' >Select Your Learning Path Before Enrolling In This Course</div>
            <div className='text-[14px] md:text-[18px] font-medium text-[#666666] mt-2 md:mt-4'>Enroll in a slower standard course which is free or a faster personalised course which is paid</div>
            <div className='w-full flex justify-between item-center mt-4'>
              <button className='text-[14px] md:text-[16px] text-[#13B284] border-2 w-[50%] mr-1 border-[#13B284] py-2 md:py-2 px-2 md:px-4 rounded-xl font-semibold font-montserrat '>Standard Course</button>
              <button className='text-[14px] md:text-[16px] text-white bg-[#13B284] w-[50%] ml-1 border-2 border-[#13B284] py-2 md:py-2 px-2 md:px-4 rounded-xl font-semibold font-montserrat  whitespace-nowrap'>Personalised Course</button>
            </div>
       </div>
        </Dialog>}  */}
    </>
  );
};

export default CardButtons;
