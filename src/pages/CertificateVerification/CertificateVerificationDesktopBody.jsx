import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
import { faAngleDown, faAngleUp, faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IKImage } from "imagekitio-react";
import React, { useEffect, useState } from "react";
import { FidgetSpinner } from "react-loader-spinner";
import { useDispatch, useSelector } from "react-redux";
import { getPersonaliseSkillData, getPersonaliseSyllabusData } from "../../redux/actions/certificate";
import Constants from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";
import './defaultStyle.css'
import UserForm from "./UserForm";


const CertificateVerificationBody = ({ certificateData }) => {
  const [userSkills, setUserSkills] = useState([]);
  const [syllabus, setSyllabus] = useState([]);
  const [syllabus1, setSyllabus1] = useState([]);
  const [syllabus2, setSyllabus2] = useState([]);
  const dispatch = useDispatch();
  function getHeading(type) {
    let result;
    switch (type) {
      case "certified":
        result = "Quiz";
        break;
      case "personalized":
        result = "Personalised Course";
        break;
      case "task":
        result = "Project";
        break;
      default:
        result = "Course";
        break;
    }
    console.log(type , result);
    return result;
  }
  // const knownSkills = ['Signups and conversion numbers can be used to measure success of product marketing efforts.','Signups and conversion numbers can be used to measure success of product marketing efforts.' ,'Signups and conversion numbers can be used to measure success of product marketing efforts.','Signups and conversion numbers can be used to measure success of product marketing efforts.']

  useEffect(()=>{

    if(certificateData?.certificate_type === 'personalized')
    {
      dispatch(getPersonaliseSkillData(certificateData?.email,certificateData?.skill_name,(sucessObj)=>{ setUserSkills(sucessObj)},(errorObj)=>{} ))

      dispatch(getPersonaliseSyllabusData(certificateData?.email,certificateData?.skill_name,(sucessObj)=>{ 
        
        setSyllabus(sucessObj);   
        
        const midpoint = Math.ceil(sucessObj.length / 2);

  // Split the array into two parts
  setSyllabus1(sucessObj.slice(0, midpoint));
  setSyllabus2(sucessObj.slice(midpoint));
    } , (errorObj)=>{}))
    

  }
  else if(certificateData?.certificate_type ==="skill"){
    setSyllabus(certificateData?.mskills_of_skill);   
    const midpoint = Math.ceil(certificateData?.mskills_of_skill?.length / 2);
    setSyllabus1(certificateData?.mskills_of_skill?.slice(0, midpoint));
    setSyllabus2(certificateData?.mskills_of_skill?.slice(midpoint));
    //setSyllabus(certificateData?.mskills_of_skill);
  }

  else if(certificateData?.certificate_type ==="mskill"){
    setSyllabus(certificateData?.lessons_of_mskill); 
    const midpoint = Math.ceil(certificateData?.lessons_of_mskill?.length / 2);
    setSyllabus1(certificateData?.lessons_of_mskill?.slice(0, midpoint));
    setSyllabus2(certificateData?.lessons_of_mskill?.slice(midpoint));
  }
  },[certificateData])
 
  console.log('print', certificateData );

  const isPersonalise =
    certificateData?.certificate_type === "personalized" ? true : false;
  const isCertified =
    certificateData?.certificate_type === "certified" ? true : false;

  const isSkill = certificateData?.certificate_type === "skill" ? true : false;
  const isMskill =  certificateData?.certificate_type === "mskill" ? true : false;
  const [activeSkills1,setActiveSkills1] = useState({});
  const [activeSkills2,setActiveSkills2] = useState({});
  const [isFormSubmitted , setIsFormSubmitted] = useState(false);
   const userDetails = useSelector((store) => store?.certificateVerification?.userInfo);

  return (
    <div
      className="flex w-full flex-col items-center  justify-center pt-6 pb-20 leading-tight md:pt-10 radial-gradient-background"
    >
      <div className="w-[90%] md:w-[80%] ">
        <div className="text-center md:text-left">
          <div
            className="text-[16px] md:text-[18px] semi-transparent-text"
            
          >
            {getHeading(certificateData?.certificate_type)} Certificate
          </div>
          <div className="text-[24px] font-semibold text-white md:text-[26px]">
            {certificateData?.certificate_name}
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse items-center justify-center gap-6 md:flex-row md:items-start md:justify-between">
          <div className="w-full md:w-[35%] ">
            <div className="flex h-[110px] w-full flex-col items-center justify-center rounded-2xl bg-[#2D4F71] px-4 py-0">
              <div className="mb-4 flex items-center justify-between">
                {!isCertified && (
                  <div className="mr-6 flex flex-col items-center justify-center leading-6">
                    <div className="text-[20px] font-bold text-white md:text-[22px] ">
                      Passed
                    </div>
                    <div
                      className="text-[14px] font-semibold semi-transparent-text md:text-[16px]"
                    
                    >
                      SCORE
                    </div>
                  </div>
                )}
                {isCertified && (
                  <div className="mr-6 flex flex-col items-center justify-center leading-6">
                    <div className="text-[20px] font-bold text-white md:text-[22px] ">
                      {certificateData?.score}%
                    </div>
                    <div
                      className="text-[14px] font-semibold semi-transparent-text md:text-[16px]"
                    >
                      SCORE
                    </div>
                  </div>
                )}
                {isCertified && (
                  <div className="ml-6 mr-6 flex flex-col items-center justify-center leading-6">
                    <div className="text-[20px] font-bold text-white md:text-[22px] ">{`${
                      certificateData?.user_rank
                    }/${certificateData?.user_rank * 4}`}</div>
                    <div
                      className="text-[14px] font-semibold semi-transparent-text md:text-[16px]"
                    >
                      RANK
                    </div>
                  </div>
                )}

                <div className="ml-6 flex flex-col items-center justify-center leading-6">
                  <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                      "https://assets.learntube.ai/files/CertificateVerification/Group%209964.svg?updatedAt=1702543641793"
                    }
                  />
                  <div
                    className="text-[14px] font-semibold semi-transparent-text md:text-[16px]"
                  >
                    VERIFIED
                  </div>
                </div>
              </div>
              <div
                className="cursor-pointer text-[16px] font-semibold text-[#7FC241] underline md:text-[18px]"
                onClick={(e) =>
                  {
                    Mixpanel.track(Constants.Mixpanel.COMPARE_YOUR_SCORE_BUTTON_CLICKED);
                  window.open(`https://certified.learntube.ai/skill_name=${certificateData?.certificate_name}?utm_source=certificate-verification&utm_medium=compare-score&unique_certificate_id=${certificateData?.unique_certificate_id
                  }`, "_blank")
                  }
                }
              >
                Compare Your Score With {certificateData?.name?.split(" ")[0]}
                's!
              </div>
            </div>
            <div className="mt-9 text-[24px] font-semibold text-white md:text-[26px]">
              Grow Your Career With LearnTube
            </div>
            <div className="mt-4 flex h-[175px] w-full flex-col items-center justify-center rounded-2xl bg-[#2D4F71] px-4 py-0">
              <div className="flex items-center justify-between ">
                <div className="text-[20px] text-white md:text-[22px]">
                  Take Our Quiz &{" "}
                  <span className="font-semibold text-[#00C1FF]">
                    Get Certified
                  </span>{" "}
                  In Any Skill Of Your Choice
                </div>
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src={
                    "https://assets.learntube.ai/files/CertificateVerification/Group%209966.svg?updatedAt=1702543642116"
                  }
                  className="ml-0"
                />
              </div>
              <button
                className="mt-5 h-[43px] w-full cursor-pointer rounded-lg bg-[#7FC241] text-[16px] font-semibold md:text-[18px]"
                onClick={(e) =>
                  {
                    Mixpanel.track(Constants.Mixpanel.GET_CERTIFIED_BUTTON_CLICKED);
                  window.open(`https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=get-certified&unique_certificate_id=${certificateData?.unique_certificate_id
                  }`, "_blank")
                  }
                }
              >
                Get Certified Quick
              </button>
            </div>
            <div className="mt-4 flex h-[175px] w-full flex-col items-center justify-center rounded-2xl bg-[#2D4F71] px-4 py-0">
              <div className="flex items-center justify-between ">
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src={
                    "https://assets.learntube.ai/files/CertificateVerification/Group%209965.svg?updatedAt=1702543641836"
                  }
                  className="mr-4"
                />

                <div className="text-[20px] text-white md:text-[22px]">
                  Build Your Own{" "}
                  <span className="font-semibold text-[#00C1FF]">
                    Personalised Course
                  </span>{" "}
                  For Any Subject
                </div>
              </div>
              <button
                className="mt-5 h-[43px] w-full cursor-pointer rounded-lg bg-[#7FC241] text-[16px] font-semibold md:text-[18px]"
                onClick={(e) =>
                  {
                    Mixpanel.track(Constants.Mixpanel.BUILD_PERSONALISED_COURSE_BUTTON_CLICKED);
                  window.open("https://personalise.learntube.ai?utm_source=certificate-verification&utm_medium=build-course", "_blank")
                  }
                }
              >
                Build A Personalise Course
              </button>
            </div>
           
            {isPersonalise && userSkills?.length > 0 && (
              <div className="mt-9 text-[24px] font-semibold text-white md:text-[26px]">
                {certificateData?.name?.split(" ")[0]}'s Performance in Other Skills
              </div>
            )}
            {isPersonalise && userSkills?.length > 0 && (
              <div className="mt-4 flex flex-col">
                <div className="flex flex-row items-center justify-between rounded-t-2xl bg-[#3E6D9C] p-4">
                  <div className="text-[14px] font-semibold text-white md:text-[16px]">
                    Skill Name
                  </div>
                  <div className="text-[14px] mr-2 font-semibold text-white md:text-[16px]">
                    Score
                  </div>
                </div>

                {userSkills?.map((item, index) => (
                  <div className="flex w-full flex-row items-center justify-between border-b-[1px] border-b-[#3373B4] bg-[#2D4F71] p-4">
                    <div className="text-[14px] font-semibold text-white underline md:text-[16px]">
                      {item}
                    </div>
                    <div className="text-[14px] font-semibold text-white md:text-[16px]">
                      PASSED
                    </div>
                  </div>
                ))}
                <div className="w-full rounded rounded-b-2xl bg-[#2D4F71] p-4">
                  <button className="w-full rounded-lg border-2 border-[#7FC241] p-2 text-[16px] font-semibold text-[#7FC241] md:text-[18px]" onClick={(e)=> { Mixpanel.track(Constants.Mixpanel.TEST_AND_CERTIFIY_BUTTON_CLICKED); window.open(`https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=test-certify&unique_certificate_id=${certificateData?.unique_certificate_id}`,'_blank')} }>
                    Test And Certify Your Skills
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="w-[83%]">
            <div className="flex items-center justify-center rounded-2xl bg-[#2D4F71] p-6">
              {!certificateData?.certificate_image_link ? (
                <FidgetSpinner />
              ) : (
                <img
                  alt="user certificate image"
                  src={certificateData?.certificate_image_link}
                  className="object-fit h-full w-full"
                />
              )}
            </div>
            




{isMskill && syllabus?.length> 0 && (
              <div className="mt-9 text-white">
                <div className="flex justify-between">
                  <div className="text-[24px] font-semibold md:text-[26px]">
                    {certificateData?.name?.split(" ")[0]}'s Course Syllabus
                  </div>
                  <button className="w-[40%] rounded-lg border-2 border-[#7FC241] p-2 text-[16px] font-semibold text-[#7FC241] md:text-[18px]" onClick={(e)=> { Mixpanel.track(Constants.Mixpanel.TEST_AND_CERTIFIY_BUTTON_CLICKED); window.open(`https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=test-certify&unique_certificate_id=${certificateData?.unique_certificate_id}`,'_blank')} }>
                    Test And Certify Your Skills
                  </button>
                </div>
                <div className="mt-4 flex justify-center  gap-4">
                 
                <div className="grid auto-rows-max gap-4 w-[50%]">
                {
                  syllabus1?.map((item,index)=>
                  <div className="flex flex-col justify-start p-4 items-start bg-[#2D4F71] rounded-2xl">
                    <div className="flex w-full flex-row justify-between items-center " onClick={(e)=>{ 
                    if(activeSkills1[index]){
                      setActiveSkills1((prev)=> {let temp = {...prev}; temp[index] = false; return temp; });
                    }else{
                      setActiveSkills1((prev)=> {let temp = {...prev}; temp[index] = true; return temp; });
                    }
                  
                            
                  }
                              
                  }>
                    <div className="flex justify-center items-center">
                      <FontAwesomeIcon icon={faCheckCircle} size="lg" className="mr-2 text-[#00C838]"/>
                      <div className="text-[18px] font-semibold md:text-[20px]"> {item?.['lesson-name']}</div>
                     </div>
                    </div>
                      </div>)
    }
                </div>

                {/* Second column */}
                <div className="grid auto-rows-max gap-4 w-[50%]">
                {
                 syllabus2?.map((item,index)=>
                  <div className="flex flex-col justify-center p-4 items-start bg-[#2D4F71] rounded-2xl">
                    <div className="flex w-full flex-row justify-between items-center " onClick={(e)=>{ 
                      console.log('cicked')
                    if(activeSkills2[index]){
                      setActiveSkills2((prev)=> {let temp = {...prev}; temp[index] = false; return temp; });
                    }else{
                      setActiveSkills2((prev)=> {let temp = {...prev}; temp[index] = true; return temp; });
                    }
                  
                    console.log(activeSkills2);         
                  }
                              
                  }>
                    <div className="flex justify-center items-center">
                      <FontAwesomeIcon icon={faCheckCircle} size="lg" className="mr-2 text-[#00C838]"/>
                      <div className="text-[18px] font-semibold md:text-[20px]"> {item?.['lesson-name']}</div>
                     </div>
                    </div>
                      </div>)
    }
                </div>
                
                </div>
              </div>
            )}

{isSkill && syllabus?.length> 0 && (
              <div className="mt-9 text-white">
                <div className="flex justify-between">
                  <div className="text-[24px] font-semibold md:text-[26px]">
                    {certificateData?.name?.split(" ")[0]}'s Course Syllabus
                  </div>
                   <button className="w-[40%] rounded-lg border-2 border-[#7FC241] p-2 text-[16px] font-semibold text-[#7FC241] md:text-[18px]" onClick={(e)=> { Mixpanel.track(Constants.Mixpanel.TEST_AND_CERTIFIY_BUTTON_CLICKED); window.open(`https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=test-certify&unique_certificate_id=${certificateData?.unique_certificate_id}`,'_blank')} }>
                    Test And Certify Your Skills
                  </button>
                </div>
                <div className="mt-4 flex justify-center  gap-4">
                 
                <div className="grid auto-rows-max gap-4 w-[50%]">
                {
                  syllabus1?.map((item,index)=>
                  <div className="flex flex-col justify-start p-4 items-start bg-[#2D4F71] rounded-2xl">
                    <div className="flex w-full flex-row justify-between items-center cursor-pointer" onClick={(e)=>{ 
                    if(activeSkills1[index]){
                      setActiveSkills1((prev)=> {let temp = {...prev}; temp[index] = false; return temp; });
                    }else{
                      setActiveSkills1((prev)=> {let temp = {...prev}; temp[index] = true; return temp; });
                    }
                  
                            
                  }
                              
                  }>
                    <div className="flex justify-center items-center">
                      <FontAwesomeIcon icon={faCheckCircle} size="lg" className="mr-2 text-[#00C838]"/>
                      <div className="text-[18px] font-semibold md:text-[20px]"> {item?.['mSkill-name']}</div>
                     </div>
                     <FontAwesomeIcon className="" icon={activeSkills1?.[index] ? faAngleUp : faAngleDown}/>
                    </div>
                    {activeSkills1[index] && item?.lessons_of_mskill?.map((subItem,subIndex)=> <div className="flex mt-2 flex-row justify-start items-center w-full py-1 ">
                      <div className="rounded-full bg-[#6193C4] p-1.5 mr-2"></div>
                      <div className="text-[16px] font-medium md:text-[18px]">{subItem?.['lesson-name']}</div></div>) }
                      </div>)
    }
                </div>

                {/* Second column */}
                <div className="grid auto-rows-max gap-4 w-[50%]">
                {
                 syllabus2?.map((item,index)=>
                  <div className="flex flex-col justify-center p-4 items-start bg-[#2D4F71] rounded-2xl">
                    <div className="flex w-full flex-row justify-between items-center cursor-pointer" onClick={(e)=>{ 
                      console.log('cicked')
                    if(activeSkills2[index]){
                      setActiveSkills2((prev)=> {let temp = {...prev}; temp[index] = false; return temp; });
                    }else{
                      setActiveSkills2((prev)=> {let temp = {...prev}; temp[index] = true; return temp; });
                    }
                  
                    console.log(activeSkills2);         
                  }
                              
                  }>
                    <div className="flex justify-center items-center">
                      <FontAwesomeIcon icon={faCheckCircle} size="lg" className="mr-2 text-[#00C838]"/>
                      <div className="text-[18px] font-semibold md:text-[20px]"> {item?.['mSkill-name']}</div>
                     </div>
                     <FontAwesomeIcon className="" icon={activeSkills2?.[index] ? faAngleUp : faAngleDown}/>
                    </div>
                    {activeSkills2[index] && item?.lessons_of_mskill?.map((subItem,subIndex)=> <div className="flex mt-2 flex-row justify-start items-center w-full py-1 ">
                      <div className="rounded-full bg-[#6193C4] p-1.5 mr-2"></div>
                      <div className="text-[16px] font-medium md:text-[18px]">{subItem?.['lesson-name']}</div></div>) }
                      </div>)
    }
                </div>
                
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {
        !isFormSubmitted && <UserForm isModalEnabled={!isFormSubmitted} setIsModalEnabled={setIsFormSubmitted} certificateData={certificateData}          />
      }
    </div>
  );
};

export default CertificateVerificationBody;
