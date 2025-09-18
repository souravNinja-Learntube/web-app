import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faSearch,
  faArrowCircleLeft,
  faTimesCircle,
  faCloudSun,
  faSun,
  faMoon
} from "@fortawesome/free-solid-svg-icons";
import { getAllCourses } from "../../redux/actions/courses";
import { getAllSkills } from "../../redux/actions/skills";
import { checkUserAccess, setOnboardingData } from "../../redux/actions/authentication";
import Spinner from "../../components/Spinner";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import LoadingScreen from "./LoadingScreen";
import {
  getGoalsAndRoles,
  onboardingSearch,
} from "../../redux/actions/userActivity";
import { useDebounce1 } from "../../hooks/useDebounce";
import { IKImage } from "imagekitio-react";
import ProgressBar from "../ContentPlayerPage/Quiz/ProgressBar";
import { set } from "lodash";

const Onboarding = () => {
  const user_name = useSelector((store) => store?.profileDetails?.name);
  const wa_code = useSelector((store) => store?.profileDetails?.wa_code);
  const [allCourses, setAllCourses] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillId, setSkillID] = useState(null);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [dropDownResult, setDropdownResult] = useState("");
  const [roles, setRoles] = useState([]);
  const [goals, setGoals] = useState([]);
  const [isGoalSelected, setIsGoalSelected] = useState(false);
  const [activeRole , setActiveRole] = useState({id : -1});
  const [activeGoal , setActiveGoal] = useState({id : -1});
  const [itemNotSure , setItemNotSure] = useState({ id : -1});
  const [isOnBoarded , setIsOnBoarded] = useState(false);
  const [searchClickStep , setSearchClickStep] = useState(-1);
  const [timeSlot, setTimeSlot] = useState("morning");
  const inputRef = useRef(null);
  const all_courses = useSelector(store => store?.courses?.allCourses)


  const [prevState , setPrevState] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const stepStr = [
    "Select the domain you are interested in",
    `Select the course you’re interested in`,
    "Help us to create a better experience",
    "Help us to create a better experience",
    "When do you generally like to learn"
  ];

  const headings = [
    'Welcome to Learntube',
    'Time to choose your free course',
    'Tell us more',
    'Let’s customise your experience',
    'Let’s customise your experience'
  ]

  useEffect(() => {
    setIsLoading(true);
    dispatch(
      getAllCourses((res) => {
        setAllCourses(res);
        setIsLoading(false);
      })
    );

    dispatch(checkUserAccess((successObj)=>{ setIsOnBoarded(successObj?.is_onboarded);  }))

    dispatch(
        getGoalsAndRoles(
          (successObj) => {
            const filteredGoals = (successObj?.data).filter(
              (item) => item?.type === "goal"
            );
            const fileredRoles = (successObj?.data).filter(
              (item) => item?.type === "role"
            );

            setRoles(fileredRoles);
            setGoals(filteredGoals);
          },
          (errObj) => {}
        )
      );
      inputRef.current.value= ""
  }, []);

  const handleSearchClick = (item) => {
    setSearchClickStep(step);
    setSearchText("");

    if(isOnBoarded){
      setStep(4);
      setPrevState(2);
    }
    else{
    setPrevState((prev)=> step);
    setStep(3);
    
    }
    setSkillID(item?.id);
  };
  const handleClick = (item) => {
    if (step === 1) {
      setStep(step + 1);
      setPrevState(step);
      setIsLoading(true);
      dispatch(
        getAllSkills(item?.course_slug, (res) => {
          setSkills(res);
          setIsLoading(false);

          setItemNotSure( res?.[0]);

          const data = res.filter((i)=> i?.is_default === true)

          if(data.length === 1){
          setItemNotSure( data );
          }
        })
      );
      Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_ONE);
    } else if (step === 2) {
      if(isOnBoarded){
        setStep(step + 2);
        setPrevState(step);
      }
      else{
      setStep(step + 1);
      setPrevState(step);
      }
      setSearchClickStep(-1);
      setSkillID(item?.id);
      Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_TWO);
    } else if (step === 3) {
      setStep(step + 1);
      setPrevState(step);
    } else if (step === 4) {
      setStep(step + 1);
      setPrevState(step);
      // setActiveRole(item)
      Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_FOUR);
    } else if (step === 5) {
      Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_FIVE);
      setTimeSlot(item)
      setStep(step + 1)
      setPrevState(step)
      dispatch(
        setOnboardingData(skillId,  timeSlot, activeGoal?.goal_name , activeRole?.goal_name , !isOnBoarded , (res) => {
          //console.log('redirectinng...')
          navigate(
            `/${res?.data?.course_slug}/${res?.data?.skill_slug}/${res?.data?.mskill_slug}/${res?.data?.id}`
          );

          console.log('location' , res)
        } ,(errObj)=>{})
      );
    }
  };

  // console.log(step, activeGoal?.type, activeRole?.type, isOnBoarded);
  console.log(itemNotSure ,'not sure')
  const handleInputChange = useDebounce1((e) => {
    if (e.target.value === "") {
      setDropdownResult(null);
      setSearchText(e.target.value);
      return;
    }
    // console.log(e.target.value)
    setSearchText(e.target.value);
    dispatch(
      onboardingSearch(
        e.target.value,
        (successObj) => {
          setDropdownResult(successObj);
        },
        (errObj) => {}
      )
    );
  }, 500);

  
  function handleChange(e) {
    handleInputChange(e);
  }
  
  return (
    <div className="absolute top-0 z-10 flex h-screen w-full flex-col items-center justify-start  overflow-y-auto bg-[#1C233D] font-montserrat text-white">
      <div className="flex w-full flex-col relative items-center justify-between md:justify-center  gap-4 px-16 md:flex-row">
      {step> 1 && step < 6  && <div className="absolute cursor-pointer text-xs md:text-sm font-bold justify-between items-center border-2  border-white rounded py-1 px-1 md:px-3 md:py-2 bg-[#1C233D] left-3 top-7 md:left-16 flex" onClick={(e)=> {

          if(step === 5 && isOnBoarded){
            setStep(3);
            setPrevState(1);
          }
          else if(step === 5){
            setStep(4);
            setPrevState(1);
          }
          else if(step === 4){
            setStep(3);
            setPrevState(2);
          }
          else if(step === 3){
            if(searchClickStep === 1 ){
              setStep(1);
              setPrevState(1);

            }
            else{
            setStep(2);
            setPrevState(1);
            }

          }
          else if(step === 2){
            setStep(1);
            setPrevState(1);
          }

      } }>
            <FontAwesomeIcon
              icon={faArrowCircleLeft}
              className="text-lg text-white md:text-base"
             />
      </div>}
        <div className="mt-4 rounded-lg bg-white px-1">
          <div className="flex flex-row justify-center p-1">
            <img
              className="m-2 h-10 w-10  md:h-10 md:w-10"
              src={"/img/learntubelogo.png"}
              alt="LearnTube"
            />
            <div className={`flex flex-col self-center font-sans text-black`}>
              <span className="text-lg font-bold md:text-lg">LearnTube</span>
              <span className="text-xs font-semibold">by CareerNinja</span>
            </div>
          </div>
        </div>
      </div>
      {step !== 6 && (
        <div className="w-full text-center">
          <h2 className="mt-5 text-sm font-bold md:mt-10 md:text-3xl">
            {headings[step - 1]},{" "}
            <span className="text-teal-500">{user_name.toUpperCase()}</span>
          </h2>
          <div className="w-full mt-2 flex justify-center items-center">
            <div className="w-[10%] md:w-[5%]  flex justify-center items-center">
              <ProgressBar
                  bgcolor={"#54D15A"}
                  progress={Math.floor(step) * 20}
                  height={10}
                />
            </div>
            <p className="ml-2 md:ml-2 whitespace-nowrap text-xs text-gray-300  md:text-lg">
          Step {step === 5 && isOnBoarded ? '3/3' : `${step}/${isOnBoarded ? 4 : 5}`}: {stepStr[step - 1]}:
            </p>
          </div>
          
        </div>
      )}
      {step <= 2 && (
        <div className="relative mt-5 md:w-2/3 flex w-full items-center justify-center mb-2 px-2">
          <input
            placeholder="Search for courses"
            className="focus:border-opacity-[100%] w-full rounded-lg border-[0.5px] border-[#FFFFFF] border-opacity-[60%] bg-[#1C233D] px-2 py-2 pl-10 text-sm"
            onChange={handleChange}
            ref={inputRef}
          ></input>
          <FontAwesomeIcon
            icon={faSearch}
            size={"lg"}
            className="absolute left-4 opacity-[40%] focus:opacity-[100%]"
          />
          {searchText.length > 0  && <FontAwesomeIcon
          icon={faTimesCircle}
          size={"lg"}
          className="absolute right-4 opacity-[40%] focus:opacity-[100%] cursor-pointer"
          onClick={(e)=> {inputRef.current.value = "" ; setSearchText(""); }}
          />}
        </div>
      )}
      {!isLoading ? (
         searchText.length > 0 ? (
          dropDownResult?.length > 0 ? (
            <div className="mb-2 w-full flex flex-col md:items-center">
              <div className="text-md px-2 md:w-2/3 text-white">Showing courses for: "{searchText}"</div>
              <div className="my-3 mx-auto grid grid-cols-1 gap-2 px-2 w-full md:w-2/3 md:grid-cols-2 md:gap-5">
                {dropDownResult?.map((skill) => (
                  <div
                    className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                    key={skill?.skill_slug}
                    onClick={() => handleSearchClick(skill)}
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                      <img
                        src={skill?.skill_thumbnail?.lesson_videoThumbnail}
                        alt="Course Icon"
                        className="h-8 object-cover"
                      />
                    </div>
                    <p className="md:text-center text-sm font-semibold ">
                      {skill?.["skill-name"]}
                    </p>
                    <div className="flex-1"></div>
                    <FontAwesomeIcon
                      icon={faAngleRight}
                      size="xl"
                      className="mr-3 text-gray-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex w-full flex-col items-center justify-center">
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/Landing-page-v3/Group_7494.svg?updatedAt=1680766923694"
                }
                transformation={[
                  {
                    height: "110",
                    width: "110",
                  },
                ]}
                className="mt-32"
              />
              <div className="text-sm">No Results Found</div>
              <button
                className="mt-4 rounded-lg border-2 border-[#13B284] bg-[#1C233D] px-10 py-2 text-sm font-medium text-[#13B284]"
                onClick={(e) => {
                  if (inputRef.current) {
                    inputRef.current.value = '';
                  }
                  setSearchText("");
                  setStep(1);
                }}
              >
                Explore All Courses
              </button>
            </div>
          )
        ) : (
          <div className="mb-2 w-full">
            {step === 1 && (
              <div className="my-3 mx-auto grid grid-cols-1 gap-2 px-2 md:w-2/3 md:grid-cols-2 md:gap-5">
                {allCourses?.map((course) => (
                  <div
                    className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                    key={course?.course_slug}
                    onClick={() => handleClick(course)}
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                      <img
                        src={course?.course_icon?.url}
                        alt="Course Icon"
                        className="h-8 object-cover"
                      />
                    </div>
                    <p className="md:text-center text-sm font-semibold ">
                      {course?.["course-name"]?.replace("Course", "")}
                    </p>
                    <div className="flex-1"></div>
                    <FontAwesomeIcon
                      icon={faAngleRight}
                      size="xl"
                      className="mr-3 text-gray-700"
                    />
                  </div>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="my-3 mx-auto grid grid-cols-1 gap-2 px-2 md:w-2/3 md:grid-cols-2 md:gap-5">
                {skills?.map((skill) => (
                  <div
                    className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                    key={skill?.skill_slug}
                    onClick={() => handleClick(skill)}
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                      <img
                        src={skill?.skill_thumbnail}
                        alt="Course Icon"
                        className="h-8 object-cover"
                      />
                    </div>
                    <p className="md:text-center text-sm font-semibold ">
                      {skill?.["skill-name"]}
                    </p>
                    <div className="flex-1"></div>
                    <FontAwesomeIcon
                      icon={faAngleRight}
                      size="xl"
                      className="mr-3 text-gray-700"
                    />
                  </div>
                ))}
                <div
                    className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white hover:text-white hover:bg-[#086788]"
                    onClick={() => handleSearchClick(itemNotSure)}
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                      <img
                        src={'https://assets.learntube.ai/files/Landing-page-v3/question-mark-chat-bubble_1.svg?updatedAt=1680847833213'}
                        alt="Course Icon"
                        className="h-8 object-cover"
                      />
                    </div>
                    <p className="text-center text-sm font-semibold text-gray-700">
                      I'm not sure
                    </p>
                    <div className="flex-1"></div>
                    <FontAwesomeIcon
                      icon={faAngleRight}
                      size="xl"
                      className="mr-3 text-gray-700"
                    />
                  </div>
              </div>
            )}
            {step === 3 && (
              <>
                <div>
                  <div className="px-2 mx-auto mt-2 text-sm md:w-2/3">
                    What is your primary goal of learning?
                  </div>
                  <div className="my-3 mx-auto grid grid-cols-1 gap-2 px-2 md:w-2/3 md:grid-cols-2 md:gap-5">
                    {goals?.map((goal) => (
                      <div
                        className={`flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white  hover:text-white hover:bg-[#086788] ${activeGoal?.id === goal?.id ?  'bg-[#086788] text-white' : 'text-gray-700'}`}
                        key={goal?.id}
                        onClick={() => {
                          setStep(4);
                          setIsGoalSelected(true);
                          setActiveGoal(goal)
                          Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_THREE);
                        }}
                      >
                        <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                          <img
                            src={goal?.goal_icon}
                            alt="Goal Icon"
                            className="h-8 object-cover"
                          />
                        </div>
                        <p className="text-center text-sm font-semibold ">
                          {goal?.goal_name}
                        </p>
                        <div className="flex-1"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {step === 4 && 
            (
                  <div className="mt-10 w-full flex flex-col justify-center items-center">
                    <div className="px-2 md:w-2/3">What is your current role?</div>
                    <div className="my-3 mx-auto grid grid-cols-1 gap-2 px-2 w-full md:w-2/3 md:grid-cols-2 md:gap-5">
                      {roles?.map((role) => (
                        <div
                          className={`flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]`}
                          key={role?.id}
                          onClick={() => {setActiveRole(role); setStep(5); Mixpanel.track(Constants.Mixpanel.ONBOARDING_STEP_FOUR);
                          }}
                        >
                          <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                            <img
                              src={role?.goal_icon}
                              alt="Goal Icon"
                              className="h-8 object-cover"
                            />
                          </div>
                          <p className="text-center text-sm font-semibold ">
                            {role?.goal_name}
                          </p>
                          <div className="flex-1"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            }
            {step === 5 && 
             (
              <div className="my-6 mx-auto grid grid-cols-1 gap-2 px-2 md:w-1/3 md:gap-5">
                <div
                  className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                  onClick={() => {handleClick("morning")}}
                >
                  <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                    <FontAwesomeIcon
                      icon={faCloudSun}
                      size="2xl"
                      className="text-orange-500"
                    />
                  </div>
                  <p className="text-center text-sm font-semibold ">
                    Morning
                  </p>
                  <div className="flex-1"></div>
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    size="xl"
                    className="mr-3 text-gray-700"
                  />
                </div>
                <div
                  className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                  onClick={() => handleClick("afternoon")}
                >
                  <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                    <FontAwesomeIcon
                      icon={faSun}
                      size="2xl"
                      className="text-yellow-400"
                    />
                  </div>
                  <p className="text-center text-sm font-semibold ">
                    Afternoon
                  </p>
                  <div className="flex-1"></div>
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    size="xl"
                    className="mr-3 text-gray-700"
                  />
                </div>
                <div
                  className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg bg-white text-gray-700 hover:text-white hover:bg-[#086788]"
                  onClick={() => handleClick("evening")}
                >
                  <div className="flex h-14 w-14 items-center justify-center bg-gray-200 p-2">
                    <FontAwesomeIcon
                      icon={faMoon}
                      size="2xl"
                      className="text-blue-400"
                    />
                  </div>
                  <p className="text-center text-sm font-semibold ">
                    Evening
                  </p>
                  <div className="flex-1"></div>
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    size="xl"
                    className="mr-3 text-gray-700"
                  />
                </div>
              </div>
            )}
            {step === 6 && <LoadingScreen />}
          </div>
        )
      ) : (
        <div className="mb-2 w-full overflow-y-auto">
          <Spinner />
        </div>
      )}
    </div>
  );
};

export default Onboarding;
