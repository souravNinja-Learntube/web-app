import { useEffect, useState } from "react";
import {
  faLock,
  faDownload,
  faFile,
  faPlusCircle
} from "@fortawesome/free-solid-svg-icons";
import "react-circular-progressbar/dist/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch, useSelector } from "react-redux";
import { Tab } from "@headlessui/react";
import { cloneDeep } from "lodash";
import {
  getCertificate,
  getCertificates,
  GetCertificatesByStatus,
  unlockCertificate,
  getCertificateLink,
  getSkillCertificateProfileSection,
  createSkillCertificate,
  getSkillCertificateLink,
  unlockSkillCertificate,
  getAggregatedCertificateCount,
} from "../../redux/actions/certificate";
import { useGamification } from "../../context/GamificationContext";
import Gamification from "../../components/Gamification";
import { userActivity } from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import { downloadCertificate, generateCertificate, getLinkFromBuffer } from "../../utils/generateCertificate";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/Spinner";
import { images } from "./imagelinks";
import Slider from "react-slick";
import './slider.css';
import ProfileBanner from "./ProfileBanner";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function CertifcateSection() {
  const [certificates, setCertificates] = useState(null);
  const [skillCertificates, setSkillCertificates] = useState(null);
  const [unlockedCertificates, setUnlockedCertificates] = useState(null);
  const [filterOption, setFilterOption] = useState("all");
  const [skillFilterOption, setSkillFilterOption] = useState(null);
  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const { setOpenConfirmationModal, setType } = useGamification();
  const email = useSelector((store) => store?.profileDetails?.email);
  const [isSpinnerActive, setIsSpinnerActive] = useState(true);
  const [isSpinnerMskillActive, setIsSpinnerMskillActive] = useState(false);
  const [activeMskill, setActiveMskill] = useState(null);
  const [isSpinnerSkillActive, setIsSpinnerSkillActive] = useState(false);
  const [activeSkill, setActiveSkill] = useState(null);
  const [aggregatedCertificateCount , setAggregatedCertificateCount] = useState('');
  
  const [isCertificateSet , setIsCertificateSet] = useState(false);
  const [toggleCertificate , setToggleCertificate] = useState(false);
  const [toggleUnlockCertificate , setToggleUnlockCertificate ] = useState(false);
  const [isUnlockCertificateSet , setIsUnlockCertificateSet] = useState(false);
  const [isSkillCertificateSet , setIsSkillCertificateSet] = useState(false);
  const [isOverlay , setIsOverlay] = useState(false);
  const [initialIndex , setInitialIndex] = useState(0);
  const [initialUnlockIndex , setInitialUnlockIndex] = useState(0);
  const [initialSkillIndex , setInitialSkillIndex] = useState(0);
  const [showCertitficates , setShowCertificates] = useState([]);
  const [unlockCertificates, setUnlockCertificates] = useState(null);
   
  
  // const user_name = useSelector((store) => store?.profileDetails?.name);

  const items = ["Earned Certificates", "In Progress", "Skill Certificates"];

  //const [rerender , setRerender] = useState(false);

  const navigate = useNavigate();
  
  useEffect(() => {
    dispatch(
      getCertificates(user_id, (successObj) => {
            setCertificates(successObj);

          
           setUnlockCertificates(successObj?.certificates.filter(
              (item) => item.certificate_unlock_status === "unlocked"
            ));
            

      })
    );

    dispatch(
      getSkillCertificateProfileSection(user_id, (successObj) => {
        setSkillCertificates(successObj);
        setIsSpinnerActive(false);
      })
    );

    dispatch(
      GetCertificatesByStatus(user_id, "unlocked", (successObj) => {
        setUnlockedCertificates(successObj);
      })
    );

  }, [user_id]);

   useEffect(()=>{

    dispatch(getAggregatedCertificateCount(30,(successObj)=> setAggregatedCertificateCount(successObj[0]?.count) , (errObj)=>{}))

  
   },[])

   console.log('toggledilter', filterOption)

   useEffect(()=>{
    setUnlockCertificates(certificates?.certificates.filter(
      (item) => item.certificate_unlock_status === "unlocked"
    ));
   }, [certificates])
   useEffect(()=> {
    if(unlockCertificates!=null && !isUnlockCertificateSet && filterOption === "unlocked"){
      if(!toggleUnlockCertificate){
    const promises = [];
    const successObj = cloneDeep(unlockCertificates);

      console.log('error', successObj,initialUnlockIndex );
    for(let i=initialUnlockIndex;i<Math.min(initialUnlockIndex + 2, Math.min(initialUnlockIndex + 4, successObj?.length)) ;i++){
          
      certificates?.certificates?.filter((item)=>{ 
        console.log('items' ,item?.mskill_slug === successObj[i]?.mskill_slug ,item?.mskill_slug , successObj[i]?.mskill_slug  );
        if(item?.mskill_slug === successObj[i]?.mskill_slug){
          
        successObj[i].certificate_image_link = item?.certificate_image_link; 
      }
     } )
         
  
      
          if(successObj[i]?.certificate_image_link === "" || successObj[i]?.certificate_image_link === null || successObj[i]?.certificate_image_link === undefined ){
            console.log('toggle1' ,successObj[i]?.mskill_slug);
            promises.push(new Promise( (resolve, reject)=>{
              dispatch(
                getCertificate(user_id, successObj[i]?.mskill_slug, async (data) => {
                  dispatch(
                    getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
                      
                      
              
              
                        successObj[i].certificate_image_link = link;
                        
                        resolve();
            
                    })
                    
                  );
                })
              )
            }));
          }
    }
  Promise.all(promises).then((data)=> {setToggleUnlockCertificate(true); setUnlockCertificates(successObj);});
      }
  else{

    const promises = [];
    const successObj = cloneDeep(unlockCertificates);

      console.log('error', successObj,initialUnlockIndex );
    for(let i=initialUnlockIndex;i<Math.min(initialUnlockIndex + 4 ,successObj?.length)  ;i++){
            
      certificates?.certificates?.filter((item)=>{ 
        console.log('items' ,item?.mskill_slug === successObj[i]?.mskill_slug ,item?.mskill_slug , successObj[i]?.mskill_slug  );
        if(item?.mskill_slug === successObj[i]?.mskill_slug){
          
        successObj[i].certificate_image_link = item?.certificate_image_link; 
      }
     } )

          if(successObj[i]?.certificate_image_link === "" || successObj[i]?.certificate_image_link === null || successObj[i]?.certificate_image_link === undefined){
            console.log('toggle2' ,successObj[i]?.mskill_slug);
            promises.push(new Promise( (resolve, reject)=>{
              dispatch(
                getCertificate(user_id, successObj[i]?.mskill_slug, async (data) => {
                  dispatch(
                    getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
                      
                      console.log('toggle2' ,successObj[i]?.mskill_slug);
              
              
                        successObj[i].certificate_image_link = link;
                        
                        resolve();
            
                    })
                    
                  );
                })
              )
            }));
          }
    }
  Promise.all(promises).then((data)=> {setIsUnlockCertificateSet(true); setUnlockCertificates(successObj); });
  }
  }
  },[unlockCertificates,initialUnlockIndex, filterOption]);
  
   useEffect(()=> {
    if(certificates!=null && !isCertificateSet){
      console.log('toggle4', toggleCertificate , isCertificateSet)
    if(!toggleCertificate){
          const promises = [];
          const successObj = cloneDeep(certificates);

            console.log('error', successObj,initialIndex );
          for(let i=initialIndex;i<Math.min(initialIndex + 2, Math.min(initialIndex + 4, successObj?.certificates?.length)) ;i++){
            console.log('toggleperks' ,successObj.certificates[i]?.mskill_slug);
              if(successObj?.certificates[i]?.certificate_image_link === "" || successObj?.certificates[i]?.certificate_image_link === null || successObj.certificates[i]?.certificate_image_link === undefined  ){

                  promises.push(new Promise( (resolve, reject)=>{
                    dispatch(
                      getCertificate(user_id, successObj.certificates[i]?.mskill_slug, async (data) => {
                        dispatch(
                          getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
                            
                            console.log('toggle1' ,successObj.certificates[i]?.mskill_slug);
                          
                    
                              successObj.certificates[i].certificate_image_link = link;
                              
                              resolve();
                  
                          })
                          
                        );
                      })
                    )
                  }));
                }
                
          }
          Promise.all(promises).then((data)=> { setToggleCertificate(true); setCertificates(successObj)});
        }
        else{
          const promises = [];
          const successObj = cloneDeep(certificates);

            console.log('error', successObj,initialIndex );
          for(let i=initialIndex+2;i<Math.min(initialIndex + 4 ,successObj?.certificates?.length) ;i++){
           

            if(successObj?.certificates[i]?.certificate_image_link === "" || successObj?.certificates[i]?.certificate_image_link === null || successObj.certificates[i]?.certificate_image_link === undefined){

              promises.push(new Promise( (resolve, reject)=>{
                dispatch(
                  getCertificate(user_id, successObj.certificates[i]?.mskill_slug, async (data) => {
                    dispatch(
                      getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
                        
                      
                
                        console.log('toggle2' ,successObj.certificates[i]?.mskill_slug);
                          successObj.certificates[i].certificate_image_link = link;
                          
                          resolve();
              
                      })
                      
                    );
                  })
                )
              }));
            }
      }
      Promise.all(promises).then((data)=> {console.log('toggle operation'); setIsCertificateSet(true); setCertificates(successObj); });

        }
    
            
}
  
  },[certificates,initialIndex]);

console.log('togglePeak' ,initialIndex , certificates?.certificates?.length);

  useEffect(()=> {
    if(skillCertificates!=null && !isSkillCertificateSet){
    const promises = [];
    const successObj = cloneDeep(skillCertificates);


    for(let i=0; i< successObj.certificates.length; i++){
            console.log('WEDNESDAY' , initialSkillIndex , successObj.certificates.length);
          if(successObj.certificates[i].certificate_image_link === "" || successObj.certificates[i].certificate_image_link === null || successObj.certificates[i].certificate_image_link === undefined){
            if(promises?.length >= 2){
              break;
            }
            promises.push(new Promise( (resolve, reject)=>{
              dispatch(
                createSkillCertificate(user_id, successObj.certificates[i]?.first_lesson?.skill_slug, async (data) => {
                  dispatch(
                    getSkillCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
                        successObj.certificates[i].certificate_image_link = link;
                        
                        resolve();
                    
                    })
                    
                  );
                })
              )
            }));
          }
    }
    
    async function processPromisesInChunks(promises) {
      try{
              const data = await Promise.all(promises);
              // Process the resolved data from the current chunk
              console.log('wednes Chunk resolved:', data);
              setSkillCertificates(successObj);
              setIsSkillCertificateSet(true);
          } catch (error) {
              // Handle any errors in the current chunk
              console.error('wednes Error in chunk:', error);
          }
      }
  

  processPromisesInChunks(promises , 2);
    
    
  // Promise.all(promises).then((data)=> { console.log('wedn'); 
  //   if(promises?.length == 0){
  //   setInitialSkillIndex(initialSkillIndex + 2);
  //    }
  //    else{ 
  //    setSkillCertificates(successObj);  
  //   }setIsSkillCertificateSet(true)});
  

  }
  },[skillCertificates]);


  //console.log(certificates);
  async function downloadSkillCertificateHandler(item) {
    dispatch(
      createSkillCertificate(
        user_id,
        item?.first_lesson?.skill_slug,
        async (data) => {
          // console.log(data?.certificate_unlock_status);
          if (data?.certificate_unlock_status === "locked") {
            await dispatch(
              unlockSkillCertificate(user_id, item?.first_lesson?.skill_slug)
            );
            dispatch(
              getSkillCertificateLink(data.unique_certificate_id, 'image_png',(link) => {
                downloadCertificate(link);
               
               
                const newUnlock = skillCertificates.certificates.map((locked) => {
                    if (locked?.skill_id === data?.skill_id) {
                      return {
                        ...locked,
                        certificate_unlock_status: "unlocked",
                        certificate_image_link: link,
                      };
                    } else return { ...locked };
                  }
                );

                setSkillCertificates((prev) => ({
                  ...prev,
                  certificates: newUnlock,
                }));
              })
            );
          } else {
            dispatch(
              getSkillCertificateLink(data.unique_certificate_id, (link) => {
                downloadCertificate(link);
              })
            );
          }
        }
      )
    );
  }

  async function downloadCertificateHandler(item) {
    dispatch(
      getCertificate(user_id, item.mskill_slug, async (data) => {
        if (data?.certificate_unlock_status === "locked") {
          await dispatch(unlockCertificate(user_id, item.mskill_slug));
          // Trigger Img download

          dispatch(
            getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
              downloadCertificate(link);
              
    
                const newUnlock = certificates.certificates.map((locked) => {
                  if (locked?.mskill_id === data?.mskill_id) {
                    return {
                      ...locked,
                      certificate_unlock_status: "unlocked",
                      certificate_image_link: link,
                    };
                  } else {
                    return locked;
                  }
                })
              setCertificates((prev) => ({ ...prev, certificates: newUnlock }));
              
            })
              
            
          );
          //setRerender(!rerender);

          //console.log(newUnlock);
        } else {
          // Trigger Img download
          //setRerender(!rerender);
          dispatch(
            getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
              downloadCertificate(link);
            })
          );
        }
      })
    );
  }

  const filterHandler = (type) => {
    if (type === "unlocked") {
      return unlockCertificates?.slice(0, initialUnlockIndex + 4 )
    }

    return certificates?.certificates?.slice(0, initialIndex + 4 );
  };

  const skillFilterHandler = (type) => {
    if (type === "Earned") {
      return skillCertificates?.certificates;
    }
    return skillCertificates?.learning_skills;
  };

  const downloadSample = (mskill_slug) => {
    setActiveMskill(mskill_slug);
    setIsSpinnerMskillActive(true);
    dispatch(
      getCertificate(user_id, mskill_slug, async (data) => {
        dispatch(
          getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
           downloadCertificate(link);
            setActiveMskill(null);
            setIsSpinnerMskillActive(false);
          })
        );
      })
    );
  };

  const downloadSkillSample = (item, index) => {
    Mixpanel.track(Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK, {
      distinct_id: email,
    });
    setActiveSkill(index);
    setIsSpinnerSkillActive(true);
    dispatch(
      createSkillCertificate(
        user_id,
        item?.first_lesson?.skill_slug,
        async (data) => {
          dispatch(
            getSkillCertificateLink(data.unique_certificate_id,'image_png', (link) => {
              downloadCertificate(link);
              setActiveSkill(null);
              setIsSpinnerSkillActive(false);
            })
          );
        }
      )
    );
  };

  function modifiedArray(){

    const newArray = images.sort((a,b)=> 0.5 - Math.random());

    return newArray.slice(0,4);
  }

  console.log('this is certificates');
  console.log(certificates);
  console.log('unlock' , unlockCertificates);
  console.log('this is skill certificates');
  console.log(skillCertificates);

//  console.log("rendering component" , skillCertificates);
  return (
    <>
      <div className="flex w-full flex-col   rounded p-4 shadow-lg md:w-11/12">
        <div className="flex justify-between items-center">
          <h2 className="mb-4 text-xl font-bold text-slate-400 md:self-center md:text-2xl">
            Certificates
          </h2>
          <div className="flex flex-col justify-center items-start ">
            <h1 className="text-sm md:text-lg font-bold">Earned Last Week</h1>
            <div className="flex justify-center items-center">
              <div className="mr-2 md:mr-3 font-black text-lg md:text-2xl">{aggregatedCertificateCount}</div>
              <div className="flex">{modifiedArray().map((e)=> <img src={e} className="w-6 h-6 md:w-7 md:h-7 rounded-full outline outline-white -ml-1" alt="user images" height={window.innerWidth > 758 ? '28px': '24px'} 
                          width={window.innerWidth > 758 ? '28px': '24px'}></img>)}</div>
            </div>
            
          </div>
        </div>
        <div className="w-full md:w-full md:px-8">
          <Tab.Group>
            {isSpinnerActive ? (
              <Spinner></Spinner>
            ) : (
              <Tab.List className="flex cursor-pointer space-x-3 p-0.5 md:space-x-7">
                {items.map((item) => (
                  <Tab
                    key={item}
                    className={({ selected }) =>
                      classNames(
                        "md:text-md py-2.5 px-1 text-sm font-semibold leading-5 text-black",
                        selected
                          ? "font-bold text-teal-600 border-b-2 border-teal-600 decoration-2 underline-offset-8 md:decoration-4"
                          : "text-black md:hover:text-teal-600"
                      )
                    }
                  >
                    {item} (
                    {item === items[2]
                      ? skillFilterOption === "Earned"
                        ? skillCertificates?.certificates.length
                        : skillCertificates?.learning_skills.length
                      : item === items[0]
                      ? certificates?.certificates.length
                      : certificates?.learning_microskills.length}
                    )
                  </Tab>
                ))}
              </Tab.List>
            )}
            <Tab.Panels className="mt-2">
              <Tab.Panel className={classNames("rounded-xl bg-white p-1")}>
                <div className="my-4 flex w-full items-center justify-end">
                  <p className="font-bold">Filter By :</p>
                  <button
                    className={`${
                      filterOption === "unlocked"
                        ? "border-2 border-cn_green bg-cn_green text-white"
                        : "border-2 border-cn_green"
                    } mx-2 rounded px-3 py-1 `}
                    onClick={() => {
                      setFilterOption("unlocked");
                    }}
                  >
                    Unlocked
                  </button>
                  <button
                    className={`${
                      filterOption === "all"
                        ? "border-2 border-cn_green bg-cn_green text-white"
                        : "border-2 border-cn_green"
                    } mx-2 rounded px-3 py-1 `}
                    onClick={() => {
                      setFilterOption("all");
                    }}
                  >
                    All
                  </button>
                </div>
                {filterHandler(filterOption)?.length > 0 ? (
                  <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                    {filterHandler(filterOption)?.map((item, index) => (
                      <div className="w-50 h-50 flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2 py-4 shadow-lg">
                        <div className="relative flex h-full w-full flex-col  items-center justify-between text-center ">
                          <img
                            src={item?.certificate_image_link}
                            className="opacity-[0.9]"
                            width={'100%'}
                            height={100}
                            alt="user certificate"
                          ></img>
                          {item?.certificate_unlock_status === "locked" && (
                            <div className="absolute top-10 text-white ">
                              <FontAwesomeIcon icon={faLock} />
                              <br />
                              <span
                                className="cursor-pointer text-xs underline"
                                onClick={(e) => {
                                  downloadSample(item.mskill_slug);
                                }}
                              >
                                Preview
                              </span>
                            </div>
                          )}
                          <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                            {item["certificate_name"]}
                          </p>
                          {item?.certificate_unlock_status === "unlocked" ? (
                            <button
                              className="group relative my-2 mx-auto flex items-center justify-center rounded-md bg-cn_green px-2 py-1 font-semibold text-white shadow hover:bg-green-400  focus:outline-none disabled:bg-slate-400 md:focus:ring-offset-2  md:focus:ring-offset-orange-200"
                              onClick={(e) => {
                                downloadSample(item?.mskill_slug);
                              }}
                            >
                              {activeMskill === item?.mskill_slug &&
                              isSpinnerMskillActive ? (
                                <span>
                                  {" "}
                                  <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                </span>
                              ) : (
                                <span>
                                  Download{" "}
                                  <FontAwesomeIcon
                                    icon={faDownload}
                                    className="mx-2"
                                  />
                                </span>
                              )}
                            </button>
                          ) : (
                            <Gamification
                              mskill_slug={item?.mskill_slug}
                              callback={downloadCertificateHandler}
                              modalType={
                                item?.certificate_type === "Paid"
                                  ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE.type}_${index}}`
                                  : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE.type}_${index}}`
                              }
                              activityDetails={
                                item?.certificate_type === "Paid"
                                  ? userActivity?.DOWNLOAD_PAID_CERTIFICATE
                                  : userActivity?.DOWNLOAD_FREE_CERTIFICATE
                              }
                              callbackData={item}
                            >
                              <button
                                className={`group relative my-2 mx-auto flex items-center justify-center rounded-md bg-orange-400 px-2  py-1 font-semibold text-white shadow hover:bg-orange-500 focus:outline-none disabled:bg-slate-400 md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenConfirmationModal(true);
                                  setType(
                                    item?.certificate_type === "Paid"
                                      ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE.type}_${index}}`
                                      : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE.type}_${index}}`
                                  );
                                  Mixpanel.track(
                                    Constants.Mixpanel
                                      .CERTIFICATE_DOWNLOAD_CLICK,
                                    {
                                      distinct_id: email,
                                    }
                                  );
                                }}
                              >
                                <span>
                                  Unlock{" "}
                                  <FontAwesomeIcon
                                    icon={faLock}
                                    className="mx-2"
                                  />
                                </span>
                              </button>
                            </Gamification>
                          )}
                        </div>
                      </div>
                    ))}
                   
                  </div>
                ) : (
                  <p className="my-4 flex w-full justify-center text-2xl font-bold text-slate-200">
                    No Certificates
                  </p>
                )}
                {/* </Slider> */}
                <div className="flex mt-4 md:mt-10 gap-2 justify-center items-center text-cn_green w-full ">
                    {filterOption ==="unlocked" ? initialUnlockIndex + 4 < unlockCertificates?.length && <button  className="mr-1 px-4 py-2 gap-2 flex justify-center items-center rounded-xl border-2 border-cn_green" onClick={(e)=> {setToggleUnlockCertificate(false); setIsUnlockCertificateSet(false); setInitialUnlockIndex((prev)=> prev + 4)}}>
                      <div className="flex-1">More </div>
                      <div className="rounded-full p-1 h-[24px] w-[24px] md:h-[22px] md:w-[22px] flex items-center justify-center text-sm border-2 border-cn_green">+</div>
                    </button>: initialIndex + 4< certificates?.certificates?.length && <button className="mr-1 px-4 py-2 gap-2 flex justify-center items-center rounded-xl border-2 border-cn_green" onClick={(e)=> {setToggleCertificate(false); setIsCertificateSet(false); setInitialIndex((prev)=> prev + 4)}}>                      <div className="flex-1">More </div>
                      <div className="rounded-full p-1 h-[24px] w-[24px] md:h-[22px] md:w-[22px] flex items-center justify-center text-sm border-2 border-cn_green">+</div>
</button>}



                    {filterOption ==="unlocked" ? (initialUnlockIndex!==0 && <button className="mr-1 p-2  rounded-xl border-2 border-cn_green" onClick={(e)=> {setIsUnlockCertificateSet(false); setInitialUnlockIndex((prev)=> prev - 4)}}><span className="rounded-full p-1 h-[24px] w-[24px] md:h-[22px] md:w-[22px] flex items-center justify-center text-sm border-2 border-cn_green">-</span></button>): initialIndex!==0 && <button className="mr-1 p-2  rounded-xl border-2 border-cn_green" onClick={(e)=> {setIsCertificateSet(false); setInitialIndex((prev)=> prev - 4)}}><span className="rounded-full p-1 h-[24px] w-[24px] md:h-[22px] md:w-[22px] flex items-center justify-center text-sm border-2 border-cn_green">-</span></button>}
                    </div>
               <ProfileBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
                {/* <div className="text-lg md:text-lg font-bold text-center">How These Can Help</div>
                <div className="w-full corousel mb-10">
                  <Slider {...settings}>
                    {
                      certificateReviews.map((review)=> 
                      <div className="">
                        <div className="flex flex-col justify-center items-center  h-[550px] md:h-[400px] px-1 md:p-2">
                          <img src={review?.review_image?.url}></img>
                        </div>
                      </div>)
                    }
                  </Slider>
                </div> */}
              </Tab.Panel>
              <Tab.Panel
                // key={idx}
                className={classNames("rounded-xl bg-white p-1")}
              >
                {/* <Slider {...mysettings}> */}
                <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                  {certificates &&
                    certificates.learning_microskills.map((item) => (
                      <div className="w-50 min-h-50 relative flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2  py-4 shadow-lg">
                        {/* <Link to={`../../${item.course_slug}/${item.skill_slug}`}> */}
                        <div className="relative flex h-full w-full flex-col items-center justify-between text-center">
                          {/* <FontAwesomeIcon
                            icon={faTrophy}
                            // className="text-yellow-400 w-2/5 h-1/2 "
                            className="text-yellow-400 "
                            size="5x"
                          /> */}
                          <img src="https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png" alt="demo certificate" width={'100%'} height={100}></img>
                          <div className="absolute top-4 flex flex-col text-white md:top-2 lg:top-7 ">
                            <FontAwesomeIcon icon={faLock} size="xs" />
                            <span
                              className="cursor-pointer text-xs  underline"
                              onClick={(e) => {
                                downloadSample(item.mskill_slug);
                              }}
                            >
                              Preview
                            </span>
                          </div>
                          <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                            {item["mSkill-name"]}
                          </p>
                          <button
                            onClick={() => {
                              navigate(
                                `/${item?.course_slug}/${item?.skill_slug}/${item?.mskill_slug}/${item?.first_lesson?.id}`
                              );
                            }}
                            className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                          >
                            Continue Learning
                          </button>
                        </div>
                        {/* </Link> */}
                        <small className="absolute top-4 -right-1 rounded-l-full bg-red-500 px-3 text-supertiny text-white">
                          Demo
                        </small>
                      </div>
                    ))}
                </div>
                {/* </Slider> */}
                <ProfileBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
              </Tab.Panel>
              <Tab.Panel>
                <div className="my-4 flex w-full items-center justify-end">
                  <p className="font-bold">Filter By :</p>
                  <button
                    className={`mx-2 rounded px-3 py-1 transition-colors duration-150 border-2  font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cn_green
                      ${skillFilterOption === "Earned"
                        ? "border-cn_green bg-cn_green text-white shadow"
                        : "border-slate-300 bg-white text-black hover:bg-slate-100 hover:border-cn_green"}
                    `}
                    onClick={() => {
                      setSkillFilterOption("Earned");
                    }}
                  >
                    Earned
                  </button>
                  <button
                    className={`mx-2 rounded px-3 py-1 transition-colors duration-150 border-2  font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cn_green
                      ${skillFilterOption === "In Progress"
                        ? "border-cn_green bg-cn_green text-white shadow"
                        : "border-slate-300 bg-white text-black hover:bg-slate-100 hover:border-cn_green"}
                    `}
                    onClick={() => {
                      setSkillFilterOption("In Progress");
                    }}
                  >
                    In Progress
                  </button>
                </div>
                {/* Combine both lists if no filter is selected */}
                {(() => {
                  const columns = 4; // or dynamically detect for responsiveness
                  const earned = (skillCertificates?.certificates || []).map(item => ({ ...item, _type: 'earned' }));
                  const inProgress = (skillCertificates?.learning_skills || []).map(item => ({ ...item, _type: 'inprogress' }));

                  if (skillFilterOption === null) {
                    const earnedPlaceholders = earned.length % columns === 0 ? 0 : columns - (earned.length % columns);

                    return (
                      <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                        {/* Render all earned cards */}
                        {earned.map((item, index) => (
                          <div key={`earned-${index}`} className="w-50 h-50 flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2 py-4 shadow-lg">
                            <div className="relative flex h-full w-full flex-col  items-center justify-between text-center ">
                              <img
                                width={'100%'} height={100}
                                src={item._type === 'earned' ? item?.certificate_image_link : "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png"}
                                className="opacity-[1]"
                                alt="user certificate"
                              ></img>
                              {/* In Progress Card */}
                              {item._type === 'inprogress' && (
                                <>
                                  <div className="absolute top-4 flex flex-col lg:top-7 ">
                                    <FontAwesomeIcon
                                      icon={faLock}
                                      className="text-white"
                                      size="xs"
                                    />
                                    <span
                                      className="cursor-pointer text-xs text-white underline"
                                      onClick={(e) => {
                                        downloadSkillSample(item);
                                      }}
                                    >
                                      Preview
                                    </span>
                                  </div>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.first_lesson?.["skill-name"]}
                                  </p>
                                  <button
                                    onClick={() => {
                                      navigate(
                                        `/${item?.first_lesson?.course_slug}/${item?.first_lesson?.skill_slug}/${item?.first_lesson?.mskill_slug}/${item?.first_lesson?.id}`
                                      );
                                    }}
                                    className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                                  >
                                    Continue Learning
                                  </button>
                                </>
                              )}
                              {/* Earned Card */}
                              {item._type === 'earned' && (
                                <>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.["certificate_name"]}
                                  </p>
                                  {item?.certificate_unlock_status ===
                                  "unlocked" ? (
                                    <button
                                      className="group relative my-2 mx-auto flex items-center justify-center rounded-md bg-cn_green px-2 py-1 font-semibold text-white shadow hover:bg-green-400  focus:outline-none disabled:bg-slate-400 md:focus:ring-offset-2  md:focus:ring-offset-orange-200"
                                      onClick={(e) =>
                                        downloadSkillSample(item, index)
                                      }
                                    >
                                      {activeSkill === index &&
                                      isSpinnerSkillActive ? (
                                        <span>
                                          {" "}
                                          <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                        </span>
                                      ) : (
                                        <span>
                                          Download{" "}
                                          <FontAwesomeIcon
                                            icon={faDownload}
                                            className="mx-2"
                                          />
                                        </span>
                                      )}
                                    </button>
                                  ) : (
                                    <Gamification
                                      callback={downloadSkillCertificateHandler}
                                      modalType={
                                        item?.certificate_type === "Paid"
                                          ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                          : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                      }
                                      activityDetails={
                                        item?.certificate_type === "Paid"
                                          ? userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL
                                          : userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL
                                      }
                                      callbackData={item}
                                      heroImage={item?.certificate_image_link}
                                    >
                                      <button
                                        className={`group relative my-2 mx-auto flex items-center justify-center rounded-md bg-orange-400 px-2  py-1 font-semibold text-white shadow hover:bg-orange-500 focus:outline-none disabled:bg-slate-400 md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setOpenConfirmationModal(true);
                                          setType(
                                            item?.certificate_type === "Paid"
                                              ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                              : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                          );
                                          Mixpanel.track(
                                            Constants.Mixpanel
                                              .CERTIFICATE_DOWNLOAD_CLICK,
                                            {
                                              distinct_id: email,
                                            }
                                          );
                                        }}
                                      >
                                        <span>
                                          Unlock{" "}
                                          <FontAwesomeIcon
                                            icon={faLock}
                                            className="mx-2"
                                          />
                                        </span>
                                      </button>
                                    </Gamification>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                        {/* Render placeholders */}
                        {Array.from({ length: earnedPlaceholders }).map((_, idx) => (
                          <div key={`placeholder-${idx}`} className="invisible" />
                        ))}
                        {/* Render all in-progress cards */}
                        {inProgress.map((item, index) => (
                          <div key={`inprogress-${index}`} className="w-50 h-50 flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2 py-4 shadow-lg">
                            <div className="relative flex h-full w-full flex-col  items-center justify-between text-center ">
                              <img
                                width={'100%'} height={100}
                                src={item._type === 'inprogress' ? "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png" : "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png"}
                                className="opacity-[1]"
                                alt="user certificate"
                              ></img>
                              {/* In Progress Card */}
                              {item._type === 'inprogress' && (
                                <>
                                  <div className="absolute top-4 flex flex-col lg:top-7 ">
                                    <FontAwesomeIcon
                                      icon={faLock}
                                      className="text-white"
                                      size="xs"
                                    />
                                    <span
                                      className="cursor-pointer text-xs text-white underline"
                                      onClick={(e) => {
                                        downloadSkillSample(item);
                                      }}
                                    >
                                      Preview
                                    </span>
                                  </div>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.first_lesson?.["skill-name"]}
                                  </p>
                                  <button
                                    onClick={() => {
                                      navigate(
                                        `/${item?.first_lesson?.course_slug}/${item?.first_lesson?.skill_slug}/${item?.first_lesson?.mskill_slug}/${item?.first_lesson?.id}`
                                      );
                                    }}
                                    className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                                  >
                                    Continue Learning
                                  </button>
                                </>
                              )}
                              {/* Earned Card */}
                              {item._type === 'earned' && (
                                <>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.["certificate_name"]}
                                  </p>
                                  {item?.certificate_unlock_status ===
                                  "unlocked" ? (
                                    <button
                                      className="group relative my-2 mx-auto flex items-center justify-center rounded-md bg-cn_green px-2 py-1 font-semibold text-white shadow hover:bg-green-400  focus:outline-none disabled:bg-slate-400 md:focus:ring-offset-2  md:focus:ring-offset-orange-200"
                                      onClick={(e) =>
                                        downloadSkillSample(item, index)
                                      }
                                    >
                                      {activeSkill === index &&
                                      isSpinnerSkillActive ? (
                                        <span>
                                          {" "}
                                          <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                        </span>
                                      ) : (
                                        <span>
                                          Download{" "}
                                          <FontAwesomeIcon
                                            icon={faDownload}
                                            className="mx-2"
                                          />
                                        </span>
                                      )}
                                    </button>
                                  ) : (
                                    <Gamification
                                      callback={downloadSkillCertificateHandler}
                                      modalType={
                                        item?.certificate_type === "Paid"
                                          ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                          : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                      }
                                      activityDetails={
                                        item?.certificate_type === "Paid"
                                          ? userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL
                                          : userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL
                                      }
                                      callbackData={item}
                                      heroImage={item?.certificate_image_link}
                                    >
                                      <button
                                        className={`group relative my-2 mx-auto flex items-center justify-center rounded-md bg-orange-400 px-2  py-1 font-semibold text-white shadow hover:bg-orange-500 focus:outline-none disabled:bg-slate-400 md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setOpenConfirmationModal(true);
                                          setType(
                                            item?.certificate_type === "Paid"
                                              ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                              : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                          );
                                          Mixpanel.track(
                                            Constants.Mixpanel
                                              .CERTIFICATE_DOWNLOAD_CLICK,
                                            {
                                              distinct_id: email,
                                            }
                                          );
                                        }}
                                      >
                                        <span>
                                          Unlock{" "}
                                          <FontAwesomeIcon
                                            icon={faLock}
                                            className="mx-2"
                                          />
                                        </span>
                                      </button>
                                    </Gamification>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  } else if (skillFilterOption === "Earned") {
                    return (
                      <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                        {earned.map((item, index) => (
                          <div key={`earned-${index}`} className="w-50 h-50 flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2 py-4 shadow-lg">
                            <div className="relative flex h-full w-full flex-col  items-center justify-between text-center ">
                              <img
                                width={'100%'} height={100}
                                src={item._type === 'earned' ? item?.certificate_image_link : "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png"}
                                className="opacity-[1]"
                                alt="user certificate"
                              ></img>
                              {/* In Progress Card */}
                              {item._type === 'inprogress' && (
                                <>
                                  <div className="absolute top-4 flex flex-col lg:top-7 ">
                                    <FontAwesomeIcon
                                      icon={faLock}
                                      className="text-white"
                                      size="xs"
                                    />
                                    <span
                                      className="cursor-pointer text-xs text-white underline"
                                      onClick={(e) => {
                                        downloadSkillSample(item);
                                      }}
                                    >
                                      Preview
                                    </span>
                                  </div>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.first_lesson?.["skill-name"]}
                                  </p>
                                  <button
                                    onClick={() => {
                                      navigate(
                                        `/${item?.first_lesson?.course_slug}/${item?.first_lesson?.skill_slug}/${item?.first_lesson?.mskill_slug}/${item?.first_lesson?.id}`
                                      );
                                    }}
                                    className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                                  >
                                    Continue Learning
                                  </button>
                                </>
                              )}
                              {/* Earned Card */}
                              {item._type === 'earned' && (
                                <>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.["certificate_name"]}
                                  </p>
                                  {item?.certificate_unlock_status ===
                                  "unlocked" ? (
                                    <button
                                      className="group relative my-2 mx-auto flex items-center justify-center rounded-md bg-cn_green px-2 py-1 font-semibold text-white shadow hover:bg-green-400  focus:outline-none disabled:bg-slate-400 md:focus:ring-offset-2  md:focus:ring-offset-orange-200"
                                      onClick={(e) =>
                                        downloadSkillSample(item, index)
                                      }
                                    >
                                      {activeSkill === index &&
                                      isSpinnerSkillActive ? (
                                        <span>
                                          {" "}
                                          <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                        </span>
                                      ) : (
                                        <span>
                                          Download{" "}
                                          <FontAwesomeIcon
                                            icon={faDownload}
                                            className="mx-2"
                                          />
                                        </span>
                                      )}
                                    </button>
                                  ) : (
                                    <Gamification
                                      callback={downloadSkillCertificateHandler}
                                      modalType={
                                        item?.certificate_type === "Paid"
                                          ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                          : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                      }
                                      activityDetails={
                                        item?.certificate_type === "Paid"
                                          ? userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL
                                          : userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL
                                      }
                                      callbackData={item}
                                      heroImage={item?.certificate_image_link}
                                    >
                                      <button
                                        className={`group relative my-2 mx-auto flex items-center justify-center rounded-md bg-orange-400 px-2  py-1 font-semibold text-white shadow hover:bg-orange-500 focus:outline-none disabled:bg-slate-400 md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setOpenConfirmationModal(true);
                                          setType(
                                            item?.certificate_type === "Paid"
                                              ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                              : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                          );
                                          Mixpanel.track(
                                            Constants.Mixpanel
                                              .CERTIFICATE_DOWNLOAD_CLICK,
                                            {
                                              distinct_id: email,
                                            }
                                          );
                                        }}
                                      >
                                        <span>
                                          Unlock{" "}
                                          <FontAwesomeIcon
                                            icon={faLock}
                                            className="mx-2"
                                          />
                                        </span>
                                      </button>
                                    </Gamification>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  } else if (skillFilterOption === "In Progress") {
                    return (
                      <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                        {inProgress.map((item, index) => (
                          <div key={`inprogress-${index}`} className="w-50 h-50 flex cursor-pointer flex-col items-center justify-between rounded bg-slate-100 p-2 py-4 shadow-lg">
                            <div className="relative flex h-full w-full flex-col  items-center justify-between text-center ">
                              <img
                                width={'100%'} height={100}
                                src={item._type === 'inprogress' ? "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png" : "https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png"}
                                className="opacity-[1]"
                                alt="user certificate"
                              ></img>
                              {/* In Progress Card */}
                              {item._type === 'inprogress' && (
                                <>
                                  <div className="absolute top-4 flex flex-col lg:top-7 ">
                                    <FontAwesomeIcon
                                      icon={faLock}
                                      className="text-white"
                                      size="xs"
                                    />
                                    <span
                                      className="cursor-pointer text-xs text-white underline"
                                      onClick={(e) => {
                                        downloadSkillSample(item);
                                      }}
                                    >
                                      Preview
                                    </span>
                                  </div>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.first_lesson?.["skill-name"]}
                                  </p>
                                  <button
                                    onClick={() => {
                                      navigate(
                                        `/${item?.first_lesson?.course_slug}/${item?.first_lesson?.skill_slug}/${item?.first_lesson?.mskill_slug}/${item?.first_lesson?.id}`
                                      );
                                    }}
                                    className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                                  >
                                    Continue Learning
                                  </button>
                                </>
                              )}
                              {/* Earned Card */}
                              {item._type === 'earned' && (
                                <>
                                  <p className=" mt-2 text-xs font-semibold line-clamp-1 md:text-base">
                                    {item?.["certificate_name"]}
                                  </p>
                                  {item?.certificate_unlock_status ===
                                  "unlocked" ? (
                                    <button
                                      className="group relative my-2 mx-auto flex items-center justify-center rounded-md bg-cn_green px-2 py-1 font-semibold text-white shadow hover:bg-green-400  focus:outline-none disabled:bg-slate-400 md:focus:ring-offset-2  md:focus:ring-offset-orange-200"
                                      onClick={(e) =>
                                        downloadSkillSample(item, index)
                                      }
                                    >
                                      {activeSkill === index &&
                                      isSpinnerSkillActive ? (
                                        <span>
                                          {" "}
                                          <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                        </span>
                                      ) : (
                                        <span>
                                          Download{" "}
                                          <FontAwesomeIcon
                                            icon={faDownload}
                                            className="mx-2"
                                          />
                                        </span>
                                      )}
                                    </button>
                                  ) : (
                                    <Gamification
                                      callback={downloadSkillCertificateHandler}
                                      modalType={
                                        item?.certificate_type === "Paid"
                                          ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                          : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                      }
                                      activityDetails={
                                        item?.certificate_type === "Paid"
                                          ? userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL
                                          : userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL
                                      }
                                      callbackData={item}
                                      heroImage={item?.certificate_image_link}
                                    >
                                      <button
                                        className={`group relative my-2 mx-auto flex items-center justify-center rounded-md bg-orange-400 px-2  py-1 font-semibold text-white shadow hover:bg-orange-500 focus:outline-none disabled:bg-slate-400 md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setOpenConfirmationModal(true);
                                          setType(
                                            item?.certificate_type === "Paid"
                                              ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL.type}_${index}}`
                                              : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL.type}_${index}}`
                                          );
                                          Mixpanel.track(
                                            Constants.Mixpanel
                                              .CERTIFICATE_DOWNLOAD_CLICK,
                                            {
                                              distinct_id: email,
                                            }
                                          );
                                        }}
                                      >
                                        <span>
                                          Unlock{" "}
                                          <FontAwesomeIcon
                                            icon={faLock}
                                            className="mx-2"
                                          />
                                        </span>
                                      </button>
                                    </Gamification>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  }
                })()}
               
               <ProfileBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </>
  );
}
