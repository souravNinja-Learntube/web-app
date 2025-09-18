import { useEffect, useState } from 'react';
import {
  faDownload,
  faShareNodes,
  faLock,
  faCheck
} from '@fortawesome/free-solid-svg-icons';
import { IKImage } from 'imagekitio-react';
import 'react-circular-progressbar/dist/styles.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import { images } from '../Profile/imagelinks';
import {
  getCertificate,
  getCertificates,
  GetCertificatesByStatus,
  unlockCertificate,
  getCertificateLink,
  createSkillCertificate,
  getSkillCertificateLink,
  unlockSkillCertificate,
  getAggregatedCertificateCount,
  getCertificateReviews,
  getCertificateUuid
} from '../../redux/actions/certificate';
import { getSkillProgress } from '../../redux/actions/contentPayer';
import { useGamification } from '../../context/GamificationContext';
import Gamification from '../../components/Gamification';
import { userActivity } from '../../common/constants';
import DummyImg from './assets/dummy.jpg';
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import { downloadCertificate, generateCertificate, getLinkFromBuffer } from '../../utils/generateCertificate';
import {
  editLastVisitedCertificate,
  editLastVisitedMicroskill,
  editRedirectType,
} from '../../redux/actions/userActivity';
import { LINKEDIN_REDIRECT_URI } from '../../config/api_config';
import MskillBanner from './MskillBanner';
function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}


export default function CertifcateSection({ mskills }) {
  const [certificates, setCertificates] = useState(null);
  const [unlockedCertificates, setUnlockedCertificates] = useState(null);
  const [skillCertificate,setSkillCertificate ] = useState(null)
  const [isEnrollToSkill , setIsEnrollToSkill ] = useState(false);
  const  [isSkillCompleted , setIsSkillCompleted] = useState(false);
  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const { setOpenConfirmationModal, setType } = useGamification();
  const email = useSelector((store) => store?.profileDetails?.email);
  const user_token = useSelector((store) => store?.authentication?.user_token);
  const enrolled_skills = useSelector((store)=> store?.userActivity?.user_enrolled_skills);
  const [skillCertificateImage , setSkillCertificateImage] = useState('');
  const navigate = useNavigate();
  const [mskillDownloadLoader, setMskillDownloadLoader] = useState(false);
  const [activeMskill, setActiveMskill] = useState(null);
  const [skillDownloadLoader, setSkillDownloadLoader] = useState(false);
  const [isOverlay , setIsOverlay] = useState(false);



  // const user_name = useSelector((store) => store?.profileDetails?.name);
  // const last_visited_certificate = useSelector((store) => store?.userActivity?.last_visited_certificate)
  // const redirect_type = useSelector(store => store?.userActivity?.redirect_type)
  // const [searchParams, setSearchParams] = useSearchParams()

  const items = ['Earned Certificates', 'In Progress','Skills Certificate'];
  const { skill_slug: skillSlug, mskill_slug } = useParams();
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const isEpsCalculated = useSelector(store=> store?.userActivity?.eps_score?.is_eps_calculated);


  useEffect(()=>{
    if(user_id){
    enrolled_skills.filter((skill)=> {
    if(skill?.skill_slug === skillSlug){
      setIsEnrollToSkill(true);
      return;
    }})
  }
  },[skillSlug]);

  useEffect(()=>{

    

   },[])
  
console.log(skillCertificateImage)
  useEffect(() => {
    if (user_token) {
      dispatch(
        getCertificates(user_id, (successObj) => {
          setCertificates(successObj);    
        })
      );
      
      dispatch(createSkillCertificate(user_id,skillSlug, (successObj)=>{
         setSkillCertificate(successObj);

         dispatch(getSkillCertificateLink(successObj?.unique_certificate_id,'image_png' , (link)=>{

        
          setSkillCertificate((prev) => ({ ...prev, certificate_image_link: link }));
         }
         ))
      }
      ))
      
      
      dispatch(getSkillProgress(user_id,skillSlug,(successObj)=>{
        setIsSkillCompleted(successObj?.['progress'] === 100)
      }));
      
      
      dispatch(
        GetCertificatesByStatus(user_id, 'unlocked', (successObj) => {
          setUnlockedCertificates(successObj);
        })
      );
    }
    
  }, [user_id,skillSlug]);
 

  async function downloadCertificateHandler(item) {
    
    dispatch(
      getCertificate(user_id, item.mskill_slug, async (data) => {
        // console.log(data?.certificate_unlock_status);
        if (data?.certificate_unlock_status === 'locked') {
          await dispatch(unlockCertificate(user_id, item.mskill_slug));
          dispatch(
            getCertificateLink(data.unique_certificate_id,'image_png', (link) => {
              downloadCertificate(link);
             
            })
          );
          const newUnlock = certificates.certificates.map((locked) => {
            if (locked?.mskill_slug === data?.mskill_slug) {
              // console.log('here');
              // console.log(locked, item);
              return { ...locked, certificate_unlock_status: 'unlocked' };
            } else {
              return locked;
            }
          });
          setCertificates((prev) => ({ ...prev, certificates: newUnlock }));
        } else {
          setMskillDownloadLoader(true);
          dispatch(
            getCertificateLink(data.unique_certificate_id,'image_png', (link) => {
              downloadCertificate(link);
              setMskillDownloadLoader(false);
            })
          );
        }
      })
    );
  }
  
  async function downloadSkillCertificateHandler(item) {
    dispatch(
      createSkillCertificate(user_id, skillSlug, async (data) => {
        // console.log(data?.certificate_unlock_status);
        if (data?.certificate_unlock_status === 'locked') {
          await dispatch(unlockSkillCertificate(user_id, skillSlug));
          dispatch(
            getSkillCertificateLink(data.unique_certificate_id,'image_png', (link) => {
              downloadCertificate(link);
              
               setSkillCertificate((prev)=> ({ ...prev, certificate_image_link: link}));
             
             
            })
          );
          
          setSkillCertificate((prev) => ({ ...prev, certificate_unlock_status: 'unlocked' }));
          
        } else {
          setSkillDownloadLoader(true);
          dispatch(
            getSkillCertificateLink(data.unique_certificate_id,'image_png', (link) => {
              downloadCertificate(link);
              setSkillDownloadLoader(false);
            })
          );
        }
      })
    );
  }

  
  function linkedinAuth(e) {
    try {
      dispatch(
        getCertificate(user_id, e?.mskill_slug, (data) => {

          const dateObj = new Date(data?.created_at);
          const month = dateObj.getMonth() + 1;
          const year = dateObj.getFullYear();
          dispatch(getCertificateUuid(data?.id,'mskill',(successObj)=>{

            window.open(`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${data?.certificate_name}&organizationId=13328177&issueYear=${year}&issueMonth=${month}&certId=${data?.unique_certificate_id}&certUrl=${successObj?.data?.url}`,'_blank')

          } , (errorObj)=>{}))
        
        })
      );
      return { success: true };
    } catch (err) {
      console.log(err);
      return { success: false };
    }
  }
  function linkedinSkillAuth(e) {
    try {
      dispatch(
        createSkillCertificate(user_id, skillSlug, (data) => {

          const dateObj = new Date(data?.created_at);
          const month = dateObj.getMonth() + 1;
          const year = dateObj.getFullYear();
          dispatch(getCertificateUuid(data?.id,'skill',(successObj)=>{

            window.open(`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${data?.certificate_name}&organizationId=13328177&issueYear=${year}&issueMonth=${month}&certId=${data?.unique_certificate_id}&certUrl=${successObj?.data?.url}`,'_blank')

          } , (errorObj)=>{}))
        
        })
      );
      return { success: true };
    } catch (err) {
      console.log(err);
      return { success: false };
    }
  }
  
  const downloadSample = (mskill_slug) => {
    Mixpanel.track(Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK, {
      distinct_id: email,
    });
    dispatch(
      getCertificate(user_id, mskill_slug, (data) => {
        dispatch(
          getCertificateLink(data.unique_certificate_id, 'image_png' , (link) => {
            downloadCertificate(link);
          })
        );
      })
    );
  };

  const downloadSkillSample = (skill_slug) => {
    Mixpanel.track(Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK, {
      distinct_id: email,
    });
    console.log(skillCertificate?.unique_certificate_id);
        dispatch(
          getSkillCertificateLink(skillCertificate?.unique_certificate_id,'image_png', (link) => {
            downloadCertificate(link);
          })
        );
  };

 
  const handleCertificateClick = (item, index) => {
    setActiveMskill(item);
    if (item?.certificate_unlock_status === 'unlocked') {
      downloadCertificateHandler(item);
    } else {
      setOpenConfirmationModal(true);
      setType(
        item?.certificate_type === 'Paid'
          ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE.type}_${index}}`
          : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE.type}_${index}}`
      );
    }
    Mixpanel.track(Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK, {
      distinct_id: email,
    });
  };

  const handleSkillCertificateClick = (data)=> {
    if(data?.certificate_unlock_status === 'unlocked'){
      downloadSkillCertificateHandler(data)
    }
    else{
     setOpenConfirmationModal(true);
     setType(
      data?.certificate_type === 'Paid'
      ? `${userActivity.DOWNLOAD_PAID_CERTIFICATE_SKILL}`
      : `${userActivity.DOWNLOAD_FREE_CERTIFICATE_SKILL}`
     )
    }
    Mixpanel.track(Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK, {
      distinct_id: email,
    });
  };

 
  return (
    <>
      <div className="  flex w-full flex-col items-start justify-start ">
        <div className="w-full md:w-full">
          {user_token ? (
            <Tab.Group>
              <Tab.List className="flex cursor-pointer space-x-3 p-0.5 md:space-x-7">
                {items.map((item) => (
                  <Tab
                    key={item}
                    className={({ selected }) =>
                      classNames(
                        'md:text-md py-2.5 px-1 text-sm font-semibold leading-5 text-black',
                        selected
                          ? 'font-bold text-[#10A786] underline decoration-2 underline-offset-8 md:decoration-4'
                          : 'text-black md:hover:text-[#10A786] '
                      )
                    }
                  >
                    {item}
                  </Tab>
                ))}
              </Tab.List>
              <Tab.Panels className="mt-2">
                <Tab.Panel className={classNames('rounded-xl bg-white p-1')}>
                  <div className="grid grid-cols-2  gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                    {certificates &&
                      certificates.certificates
                        .filter(
                          ({ skill_slug, certificate_unlock_status }) =>
                            skillSlug === skill_slug
                          // && certificate_unlock_status === 'locked'
                        )
                        .map((item, index) => (
                          <div
                            className=" relative flex  flex-col overflow-clip rounded-md border-2 bg-slate-100 shadow-lg"
                            key={index}
                            // onClick={() => handleCertificateClick(item, index)}
                          >
                            <div
                              className={`min-h-12 bg-cover bg-center bg-no-repeat p-12    ${
                                item?.certificate_unlock_status !==
                                  'unlocked' && 'brightness-50'
                              } `}
                              style={{
                                backgroundImage: `url('https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png')`,
                              }}
                            ></div>
                            {item?.certificate_unlock_status !== 'unlocked' && (
                              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 transform text-center text-white">
                                <FontAwesomeIcon icon={faLock} />
                                <br />
                                <span
                                  className="cursor-pointer text-xs underline"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    downloadSample(item.mskill_slug);
                                  }}
                                >
                                  Preview
                                </span>
                              </div>
                            )}
                            {item?.certificate_unlock_status === 'unlocked' && (
                              <FontAwesomeIcon
                                icon={faShareNodes}
                                className="absolute top-0 right-1 cursor-pointer  p-1 text-lg text-[white]"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  linkedinAuth(item);
                                }}
                                // size="1x"
                              />
                            )}
                            <Gamification
                              mskill_slug={item?.mskill_slug}
                              callback={downloadCertificateHandler}
                              modalType={
                                item?.certificate_type === 'Paid'
                                  ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE.type}_${index}}`
                                  : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE.type}_${index}}`
                              }
                              activityDetails={
                                item?.certificate_type === 'Paid'
                                  ? userActivity?.DOWNLOAD_PAID_CERTIFICATE
                                  : userActivity?.DOWNLOAD_FREE_CERTIFICATE
                              }
                              callbackData={item}
                            >
                              <button
                                // disabled={
                                //   item?.certificate_unlock_status === 'unlocked'
                                // }
                                className={`${
                                  item?.certificate_unlock_status === 'unlocked'
                                    ? 'bg-[#10A786]'
                                    : 'bg-orange-400'
                                } group relative my-2 mx-auto flex items-center justify-center rounded-md  px-2  py-1 font-medium text-white shadow  focus:outline-none disabled:bg-slate-400  md:focus:ring-2 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCertificateClick(item, index);
                                }}
                              >
                                {item?.certificate_unlock_status ===
                                'unlocked' ? (
                                  activeMskill === item && mskillDownloadLoader ?  <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"/> :   <span>
                                    Download{' '}
                                    <FontAwesomeIcon
                                      icon={faDownload}
                                      className="mx-2"
                                    />
                                  </span>
                                ) : (
                                  <span>
                                    Unlock{' '}
                                    <FontAwesomeIcon
                                      icon={faLock}
                                      className="mx-2"
                                    />
                                  </span>
                                )}
                              </button>
                            </Gamification>
                            <p className=" p-1 text-center text-xs font-semibold">
                              {item['certificate_name']}
                            </p>
                          </div>
                        ))}
                    {certificates?.certificates.filter(
                      ({ skill_slug, certificate_unlock_status }) =>
                        skillSlug === skill_slug
                      // && certificate_unlock_status === 'locked'
                    ).length === 0 && (
                      <h1 className="col-span-full py-2 text-xl text-gray-600 md:text-xl	">
                        Start Learning to see your certificates here.
                      </h1>
                    )}
                  </div>
                  {/* </Slider> */}
                <MskillBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
                </Tab.Panel>
                <Tab.Panel
                  // key={idx}
                  className={classNames('rounded-xl bg-white p-1')}
                >
                  {/* <Slider {...mysettings}> */}
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                    {certificates &&
                      certificates.learning_microskills
                        .filter(({ skill_slug }) => skillSlug === skill_slug)
                        .map((item) => (
                          <div
                            className="relative flex    flex-col overflow-clip rounded-md border-2 bg-slate-100 shadow-lg"
                            // onClick={() => {
                            //   downloadSample(item.mskill_slug);
                            // }}
                          >
                            {/* <Link to={`../../${item.course_id}/${item.skill_slug}`}> */}

                            <div
                              className="min-h-12 bg-cover bg-center bg-no-repeat p-12  brightness-50"
                              style={{
                                backgroundImage: `url('https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png')`,
                              }}
                            ></div>
                            {item?.certificate_unlock_status !== 'unlocked' && (
                              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 transform text-center text-white">
                                <FontAwesomeIcon icon={faLock} />
                                <br />
                                <span
                                  className="cursor-pointer text-xs underline"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    downloadSample(item.mskill_slug);
                                  }}
                                >
                                  Preview
                                </span>
                              </div>
                            )}

                            <small className="absolute top-4 -right-1 rounded-l-full bg-red-500 px-3 text-supertiny text-white">
                              Demo
                            </small>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                downloadSample(item.mskill_slug);
                              }}
                              className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                            >
                              Show Preview
                            </button>
                            <p className=" p-1 text-center text-xs font-semibold">
                              {item['mSkill-name']}
                            </p>
                            {/* </Link> */}
                          </div>
                        ))}
                    {certificates?.learning_microskills.filter(
                      ({ skill_slug }) => skillSlug === skill_slug
                    ).length === 0 && (
                      <h1 className="col-span-full py-2 text-xl text-gray-600 md:text-xl">
                        Start Learning to see your certificates here.
                      </h1>
                    )}
                  </div>
                  {/* </Slider> */}
                  <MskillBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
                </Tab.Panel>
                <Tab.Panel>
                  {
                    user_id && (isEnrollToSkill ? 
                        (
                        isSkillCompleted ? 
                          <div
                              className="flex flex-col  justify-center items-center"
                                // onClick={() => handleCertificateClick(item, index)}
                            >
                              <div className=" flex flex-col justify-center items-center  lg:w-3/4   overflow-clip rounded-md border-2 bg-slate-100 shadow-lg">
                              <img src={skillCertificate?.certificate_image_link}  height={420} alt="skill certificate"
                          width={'100%'} className={`md:h-[420px]  w-full ${skillCertificate?.certificate_unlock_status !== 'unlocked' && 'brightness-[1]'}`}></img>
                              {skillCertificate?.certificate_unlock_status !== 'unlocked' && ( <></>
                                // <div className="absolute top-2/4 left-1/4 -translate-x-1/2 -translate-y-1/4 transform text-center text-white">
                                //   <FontAwesomeIcon icon={faLock} />
                                //   <br />
                                //   <span
                                //     className="cursor-pointer text-xs underline"
                                //     onClick={(e) => {
                                //       e.stopPropagation();
                                //       downloadSkillSample(skillSlug);
                                //     }}
                                //   >
                                //     Preview
                                //   </span>
                                // </div>
                              )}
                              
                              {skillCertificate?.certificate_unlock_status!=='unlocked' && 
                                <div className='flex  w-full lg:w-[714px] lg:ml-[0px] -mt-[40px] lg:-mt-[62px] py-2 lg:py-4 rounded-b-lg   justify-center items-center bg-black bg-opacity-[.9] cursor-pointer'>
                                  <span className='text-white lg:text-lg'>Locked</span>
                                  <div className='px-2 py-0 bg-orange-400 rounded-md ml-2 '>
                                    <FontAwesomeIcon icon={faLock} size='xs' className=''/>
                                  </div>
                                </div>
                              }
                                
                                  {skillCertificate?.certificate_unlock_status ===
                                  'unlocked' ? (
                                    <div className='flex justify-center items-center mt-4'>
                                    <button className={`bg-[#10A786] flex self-end items-center justify-center rounded-md  px-2  py-1 lg:px-3 lg:py-2 font-medium text-white shadow  focus:outline-none disabled:bg-slate-400  md:focus:ring-2 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                    onClick={(e)=> {
                                      downloadSkillCertificateHandler();
                                      }}>
                                    {
                                    skillDownloadLoader ?
                                      <span>
                                        {" "}
                                        <div className="h-6 w-6 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
                                      </span>
                                      : <>
                                      Download{' '}
                                      <FontAwesomeIcon
                                        icon={faDownload}
                                        className="mx-2"
                                      />
                                      </>
                                    }
                                    </button>
                                    <button className={`bg-[#10A786] flex self-end items-center justify-center rounded-md  ml-7 px-3  py-2 lg:px-3 lg:py-3 font-medium text-white shadow  focus:outline-none disabled:bg-slate-400  md:focus:ring-2 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      linkedinSkillAuth(skillCertificate);
                                    } }>

                                    <FontAwesomeIcon
                                    icon={faShareNodes}
                                    // size="1x"
                                     />
                                    </button>
                                  </div>
                                  ) : (
                                    <Gamification  
                                    callback={downloadSkillCertificateHandler}
                                    modalType={
                                      skillCertificate?.certificate_type === 'Paid'
                                        ? `${userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL}`
                                        : `${userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL}`
                                    }
                                    activityDetails={
                                      skillCertificate?.certificate_type === 'Paid'
                                        ? userActivity?.DOWNLOAD_PAID_CERTIFICATE_SKILL
                                        : userActivity?.DOWNLOAD_FREE_CERTIFICATE_SKILL
                                    }
                                    callbackData={skillCertificate}
                                    heroImage={skillCertificate?.certificate_image_link}
                                  >
                                    <button className={`bg-orange-400  flex mt-4 items-center justify-center rounded-md   px-2  py-1 lg:px-3 lg:py-2 font-medium text-white shadow  focus:outline-none disabled:bg-slate-400  md:focus:ring-2 md:focus:ring-offset-2  md:focus:ring-offset-orange-200`} 
                                    onClick={(e)=>{
                                    e.stopPropagation();
                                    handleSkillCertificateClick()}
                                    }
                                    >
                                      Unlock{' '}
                                      <FontAwesomeIcon
                                        icon={faLock}
                                        className="mx-2"
                                      />
                                    </button>
                                    </Gamification>
                                  )}
                              <p className=" p-1 self-center  mt-2 text-center text-xl lg:text-2xl font-semibold">
                                {skillCertificate?.certificate_name}
                              </p>
                            </div>
                              {/* {skillCertificate?.certificate_unlock_status !== 'unlocked' && (
                                <FontAwesomeIcon
                                  icon={faShareNodes}
                                  className="absolute top-0 right-1 cursor-pointer  p-1 text-lg text-black"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    linkedinAuth(skillCertificate);
                                  }}
                                  // size="1x"
                                />
                              )} */}
                          </div>
                        :

                        //preview , download
                        <div className='flex flex-col justify-center items-center'>
                          <div className=" flex flex-col justify-center items-center  lg:w-3/4   overflow-clip rounded-md border-2 bg-slate-100 shadow-lg">
                          {/* <Link to={`../../${item.course_id}/${item.skill_slug}`}> */}
      
                        
                          <img src={skillCertificate?.certificate_image_link} height={420} alt="skill certificate"
                          width={'100%'} className='md:h-[420px] w-full self-center lg:w-full'></img>
                          <div className='flex  w-full lg:w-[714px] lg:ml-[4px] -mt-[40px] lg:-mt-[60px] py-2 lg:py-4 rounded-b-lg   justify-center items-center bg-black bg-opacity-[.9] cursor-pointer'>
                            <span className='text-white lg:text-lg'>Locked</span>
                            <div className='px-2 py-0 bg-orange-400 rounded-md ml-2 '>
                              <FontAwesomeIcon icon={faLock} size='xs' className=''/>
                            </div>
                          </div>
    
                          <a
                            onClick={(e) => {
                              downloadSkillSample(skillSlug);
                              Mixpanel.track(
                                Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK,
                                {
                                  distinct_id: email,
                                }
                              );
                            }}
                            className="group cursor-pointer relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-2   font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200">
                            Show Preview
                          </a>
                          <p className=" p-1 text-center text-2xl font-semibold">
                          { skillCertificate?.certificate_name }
                          </p> 
                        </div>
                     </div>
                       ) 
                       :

                     (
                      <div className='flex flex-col justify-center items-center'>
                        <div className=" flex flex-col justify-center items-center  lg:w-3/4   overflow-clip rounded-md border-2 bg-slate-100 shadow-lg">
                        {/* <Link to={`../../${item.course_id}/${item.skill_slug}`}> */}
    
                      
                        <img src={skillCertificate?.certificate_image_link} height={420} alt="skill certificate"
                          width={'100%'}  className='md:h-[420px] w-full self-center lg:w-full'></img>
                        <div className='flex  w-full lg:w-[714px] lg:ml-[4px] -mt-[40px] lg:-mt-[60px] py-2 lg:py-4 rounded-b-lg   justify-center items-center bg-black bg-opacity-[.9] cursor-pointer'>
                          <span className='text-white lg:text-lg'>Locked</span>
                          <div className='px-2 py-0 bg-orange-400 rounded-md ml-2 '>
                            <FontAwesomeIcon icon={faLock} size='xs' className=''/>
                          </div>
                        </div>

                        <a
                          onClick={(e) => {
                            downloadSkillSample(skillSlug);
                            Mixpanel.track(
                              Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK,
                              {
                                distinct_id: email,
                              }
                            );
                          }}
                          className="group cursor-pointer relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-2   font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200">
                          Show Preview
                        </a>
                        <p className=" p-1 text-center text-2xl font-semibold">
                        { skillCertificate?.certificate_name }
                        </p> 
                      </div>
                  </div>))
                      
                    
                  }
                <MskillBanner isOverlay={isOverlay} setIsOverlay={setIsOverlay}/>
                </Tab.Panel>
                {/* <Tab.Panel
                  // key={idx}
                  className={classNames('bg-white rounded-xl p-1')}
                >
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
                    {unlockedCertificates &&
                      unlockedCertificates
                        ?.filter(({ skill_slug }) => skillSlug === skill_slug)
                        .map((item) => (
                          <div
                            className="flex flex-col   bg-slate-100 rounded-md overflow-clip border-2 shadow-lg relative cursor-pointer"
                            onClick={() => downloadCertificateHandler(item)}
                          >
                            

                            <div
                              className="p-12 min-h-12 bg-no-repeat bg-cover bg-center "
                              style={{
                                backgroundImage: `url('https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R?ik-sdk-version=javascript-1.4.3&updatedAt=1656173052054')`,
                              }}
                            ></div>

                            <a
                              className="inline-block cursor-pointer bg-orange-400 rounded-md my-2 group text-white relative px-2 py-1 mx-auto font-semibold  justify-center items-center shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                              onClick={() => downloadCertificateHandler(item)}
                            >
                              Download
                              <FontAwesomeIcon
                                icon={faDownload}
                                className="mx-1"
                              />
                            </a>
                            <p className=" font-semibold text-xs p-1 text-center">
                              {item['certificate_name']}
                            </p>
                           
                          </div>
                        ))}
                  </div>
                 
                </Tab.Panel> */}
              </Tab.Panels>
            </Tab.Group>
          ) : (
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
              {mskills &&
                mskills.map((item) => (
                  <div className="relative flex flex-col overflow-clip rounded-md border-2 bg-slate-100 shadow-lg">
                    {/* <Link to={`../../${item.course_id}/${item.skill_slug}`}> */}

                    <div
                      className="min-h-12 bg-cover bg-center bg-no-repeat p-12  brightness-50"
                      style={{
                        backgroundImage: `url('https://assets.learntube.ai/files/TEST/CARD_jBaSGvI6R.png')`,
                      }}
                    ></div>
                    {item?.certificate_unlock_status !== 'unlocked' && (
                      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 transform text-center text-white">
                        <FontAwesomeIcon icon={faLock} />
                        <br />
                        <span className="text-xs underline">Preview</span>
                      </div>
                    )}

                    <small className="absolute top-4 -right-1 rounded-l-full bg-red-500 px-3 text-supertiny text-white">
                      Demo
                    </small>
                    <a
                      onClick={() => {
                        Mixpanel.track(
                          Constants.Mixpanel.CERTIFICATE_DOWNLOAD_CLICK,
                          {
                            distinct_id: email,
                          }
                        );
                      }}
                      className="group relative my-2 mx-auto inline-block items-center justify-center rounded-md bg-orange-400 px-2 py-1 text-xs  font-medium text-white shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200"
                      href={DummyImg}
                      download
                    >
                      Show Preview
                    </a>
                    <p className=" p-1 text-center text-xs font-semibold">
                      {item['mSkill-name']}
                    </p>
                    {/* </Link> */}
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
