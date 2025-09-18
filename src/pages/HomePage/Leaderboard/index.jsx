import { Switch } from "@headlessui/react";
import { useEffect } from "react";
import { useState } from "react";
import ReactPaginate from "react-paginate";
import { useDispatch, useSelector } from "react-redux";
import {
  editRedirectType,
  getUserActivity,
  getWeeklyLeaderboardData,
  getWeeklyLeaderboardPerPage,
} from "../../../redux/actions/userActivity";
import ExpandableDetails from "./expandableDetails";
import "./leaderboard.css";
import { IKImage } from "imagekitio-react";
import {
  GOOGLE_CONTACTS_REDIRECT_URI_LEADERBOARD,
  XANO_GOOGLE_CLIENT_ID,
} from "../../../config/api_config";
import { toast } from "react-toastify";
import { syncGoogleContacts } from "../../../redux/actions/profileDetails";
import { useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faFacebookMessenger,
  faGoogle,
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Spinner from "../../../components/Spinner/index";
import { addSocialActivity } from "../../../redux/actions/profileDetails";
import Constants, { userActivity } from "../../../common/constants";
import { getUserReferrals } from "../../../redux/actions/profileDetails";
import { Mixpanel } from "../../../config/Mixpanel";

export default function Leaderboard() {
  const [enabled, setEnabled] = useState(false);
  const [showGoogleContacts, setShowGoogleContacts] = useState(true);
  const [itemOffset, setItemOffset] = useState(0);
  // const [endOffset, setEndOffset] = useState();
  const [searchParams, setSearchParams] = useSearchParams();
  const [referralCode, setReferralCode] = useState("");
  const [isLoading , setIsLoading] = useState(false);
  const referral_id = useSelector(
    (store) => store?.profileDetails?.myreferral_id
  );
  const last_played_course = useSelector((store) =>
    store?.userActivity?.last_played_course
      ? store?.userActivity?.last_played_course
      : 22
  );
  const email = useSelector((store) => store?.profileDetails?.email);
  useEffect(() => {
    setReferralCode(
      `https://go.learntube.ai/early-access?courseID=${last_played_course}&referralID=${referral_id}`
    );
  }, []);

  const [leaderboardData, setLeaderboardData] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber , setPageNumber ] = useState(1)
  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const [pageNoOfLeaderBoard, setPageNoOfLeaderBoard] = useState(0)
  const [textOpen  , setTextOpen] = useState(false);
  const userCoinActivity = useSelector(store => store?.userActivity?.user_coin_activity)

  useEffect(() => {
    if (searchParams.get("leaderboard_code")) {
      dispatch(
        syncGoogleContacts(
          searchParams.get("leaderboard_code"),
          GOOGLE_CONTACTS_REDIRECT_URI_LEADERBOARD,
          (successObj) => {
            if (successObj.first_time) {
              toast.success("Successfully Imported Contacts!");
              setShowGoogleContacts(false);
            } else {
              toast.success("Already Imported Contacts");
            }
          }
        )
      );
    }
  }, [user_id]);

  useEffect(() => {
        let ans = userCoinActivity?.find(
          (item) => item?.activity_type === "sync_google_contacts"
        );
        // console.log({ ans })
        if (ans?.activity_count > 0) {
          setShowGoogleContacts(false);
        }
  }, [user_id,userCoinActivity]);

  useEffect(() => {
    let type = enabled ? "friends" : "global";
    // console.log(type)
    dispatch(
      getWeeklyLeaderboardPerPage(
        user_id,
        type,
        pageNumber,
        (successObj) => {
          setLeaderboardData(successObj);
          setPageCount(Math.ceil(successObj?.total_count/ 10));
          setIsLoading(false);
        }
      )
    );
    // setPageCount(leaderboardData.leaderboard.length / 10)
  }, [user_id, enabled, showGoogleContacts]);

  
  // useEffect(() => {
  //   const endOffset = itemOffset + 10;
  //   const currentItems = leaderboardData?.leaderboard?.slice(
  //     itemOffset,
  //     endOffset
  //   );
  //   setCurrentLeaderboardData(currentItems);
  //   console.log("endoffset", endOffset);
  //   console.log("currentitems", currentItems);
  //   // setEndOffset(endOffset)
  // }, [leaderboardData, itemOffset]);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    setPageNoOfLeaderBoard(event?.selected)
    let type = enabled ? "friends" : "global";
    dispatch(
      getWeeklyLeaderboardPerPage(
        user_id,
        type,
        event?.selected + 1,
        (successObj) => {
          setLeaderboardData(successObj);
        }
      )
    );
  };

  const responseCallback = async () => {
    dispatch(editRedirectType("google_contacts_leaderboard"));
    window.location.href = `https://accounts.google.com/o/oauth2/auth?response_type=code&access_type=online&client_id=${XANO_GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_CONTACTS_REDIRECT_URI_LEADERBOARD}&state=&scope=https://www.googleapis.com/auth/userinfo.email+https://www.googleapis.com/auth/userinfo.profile+https://www.googleapis.com/auth/contacts.readonly&approval_prompt=auto`;
  };

  const addSocialShareActivity = (item) => {
    dispatch(addSocialActivity(user_id, item.activity));
  };

  function copyTextHandler(referralCode) {
    navigator.clipboard.writeText(referralCode);
    toast.success("Code Copied To Clipboard!");
  }
 console.log('Tuesday' , showGoogleContacts , leaderboardData , user_id)
  const shareButtons = [
    {
      text: "Share on LinkedIn",
      icon: faLinkedinIn,
      bgColor: "bg-sky-600",
      shareableLink: "https://www.linkedin.com/sharing/share-offsite/?url=",
      points: 1,
      activity: userActivity.SHARE_LINKEDIN,
    },
    {
      text: "Share on Facebook",
      icon: faFacebook,
      bgColor: "bg-sky-800",
      shareableLink: "https://www.facebook.com/sharer/sharer.php?u=",
      points: 1,
      activity: userActivity.SHARE_FACEBOOK,
    },
    {
      text: "Share on WhatsApp",
      icon: faWhatsapp,
      bgColor: "bg-green-500",
      shareableLink: "https://api.whatsapp.com/send?text=",
      points: 1,
      activity: userActivity.SHARE_WHATSAPP,
    },
    {
      text: "Share on Messenger",
      icon: faFacebookMessenger,
      bgColor: "bg-sky-500",
      shareableLink:
        "http://www.facebook.com/dialog/send?app_id=637833910636469&redirect_uri=https://learntube.ai/my-profile/user/referrals&link=",
      points: 1,
      activity: userActivity.SHARE_MESSENGER,
    },
  ];


  return (
    <div className="my-3 md:mt-10 mx-2">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-lg md:text-2xl ml-1 md:-ml-0 font-bold">Weekly Leaderboard</h2>
        <div className="flex items-center justify-between">
          <p className="font-semibold">Global</p>
          <Switch
            checked={enabled}
            onChange={() => {
              setEnabled((prev) => !prev);
              setPageNumber(1);
              setIsLoading(true);
              Mixpanel.track(Constants.Mixpanel.WEEKLY_LEADERBOARD_TOGGLE, {
                distinct_id: email,
              });
             }}
            className={`relative mx-3 inline-flex h-6 w-11 items-center rounded-full bg-[#FFE7BE]`}
          >
            <span
              className={`${
                enabled ? "translate-x-6" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-[#F39F03] transition`}
            />
          </Switch>
          <p className="font-semibold">Friends</p>
        </div>
      </div>
      <div className="my-3 flex w-full items-center justify-start">
        <img
          urlEndpoint="https://assets.learntube.ai/files/"
          src={`https://assets.learntube.ai/files/homepage-banner/rewards.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1672050808445`}
          className="h-1/2 w-20 md:w-20"
          transformation={[
            {
              height: "260",
              width: "260",
            },
          ]}
        />
        <p className="ml-3">
          Top three users in the week{" "}
          <span>
            {textOpen
              ? "gets a chance to win Amazon Vouchers & Scholarships."
              : null}{" "}
            <span
              className="cursor-pointer text-blue-300 underline"
              onClick={() => setTextOpen((prev) => !prev)}
            >
              {!textOpen ? "show more..." : "hide"}
            </span>
          </span>
        </p>
      </div>
      <div className="my-6">
        { isLoading ? <Spinner/> :
        <>
        {!showGoogleContacts && leaderboardData?.leaderboard?.length > 0 && user_id && (
            <div className="flex flex-col w-full justify-center items-center">
                <div className="flex w-full items-center justify-between font-medium">
                    <div className="text-xs md:text-sm ml-10 md:ml-16">Name</div>
                    <div className="flex justify-between items-center ">
                        <div className="flex flex-col justify-between items-center text-xs md:text-sm">
                            <div>Micro skills</div>
                            <div>Completed</div>
                        </div>
                        <div className="flex flex-col justify-between items-center text-xs md:text-sm ml-2 md:ml-[40px] lg:ml-[175px]">
                            <div>Lessons</div>
                            <div>Completed</div>
                        </div>
                    </div>
            </div>
          </div>
        )}
        {!showGoogleContacts && leaderboardData?.leaderboard?.length > 0 && user_id &&
          leaderboardData?.leaderboard?.map((item,index) => (
            <div className="my-1.5 w-full">
              <ExpandableDetails item={item} index={index} />
            </div>
          ))}
        {!showGoogleContacts && leaderboardData?.leaderboard?.length > 0 && user_id &&
          leaderboardData?.user_leaderboard_detail &&
          leaderboardData?.user_leaderboard_detail?.rank > 100 && (
            <ExpandableDetails
              item={leaderboardData?.user_leaderboard_detail}
            />
          )}
        {!showGoogleContacts && leaderboardData?.leaderboard?.length > 0 && user_id && (
          <ReactPaginate
            breakLabel="..."
            nextLabel={pageNoOfLeaderBoard === 9 || pageCount === 1 ? '' : ">"}
            pageRangeDisplayed={1}
            pageCount={pageCount}
            previousLabel={pageNoOfLeaderBoard === 0 || pageCount === 1  ? "" : '<'}
            containerClassName={`flex  mx-2 my-4 text-xs font-semibold ${pageCount === 1 ? 'w-full' : ' md:w-1/3 w-1/2'} justify-between items-center text-gray-400`}
            activeClassName="bg-blue-500 text-white px-2 py-1 rounded"
            previousClassName={`${pageNoOfLeaderBoard === 0 || pageCount === 1 ? "" : "bg-gray-200 px-2 py-1 rounded"}`}
            nextClassName={`${pageNoOfLeaderBoard === 9 || pageCount === 1 ? "" : "bg-gray-200 px-2 py-1 rounded"}`}
            onPageChange={(e) => handlePageClick(e)}
          />
        )}
        {(showGoogleContacts || !(leaderboardData?.leaderboard?.length > 0) || !user_id) &&(
          <div className="relative flex flex-col items-center justify-center">
            <img
              urlEndpoint="https://assets.learntube.ai/files/"
              src={`https://assets.learntube.ai/files/homepage-banner/leaderboardClosed.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1671699388143`}
              className="h-1/2 w-full md:w-2/3"
              transformation={[
                {
                  height: "260",
                  width: "260",
                },
              ]}
            />
            <div className="absolute flex h-[8rem] w-5/6 flex-col items-center justify-between rounded-lg bg-white px-4 py-4 shadow-lg md:w-1/2">
              <div className="flex w-full items-center justify-start">
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src={`https://assets.learntube.ai/files/skill_page/google-logo.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657262670929`}
                  className="h-10 w-10"
                  transformation={[
                    {
                      height: "260",
                      width: "260",
                    },
                  ]}
                />
                <p className="ml-3 font-semibold text-[#086788]">
                  Sync Contacts to see friend’s Activities
                </p>
              </div>
              <button
                className="mx-auto w-full rounded bg-[#F87E2F] px-2 py-1 text-white"
                onClick={responseCallback}
              >
                SYNC CONTACTS NOW
              </button>
            </div>
          </div>
        )}
        {leaderboardData && user_id &&
        enabled &&
        leaderboardData?.friend_count < 10 ? (
          // true &&
          <div className="mx-2 rounded bg-[#C7F0FF] p-3">
            <p className="my-3 text-lg font-semibold">
              Invite friends and see where you stand
            </p>
            <div className=" flex w-full items-center justify-between rounded bg-gray-200 p-4">
              <div className="break-all text-sm text-[#086788]">
                {referralCode}
              </div>
              <div className="ml-2 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faCopy}
                  size="m"
                  className="cursor-pointer "
                  onClick={() => copyTextHandler(referralCode)}
                />
              </div>
            </div>
            <div className="my-3 flex w-full items-center justify-center">
              {shareButtons.map((item) => (
                <a
                  className={`mx-2 rounded border px-3 py-3 ${item.bgColor} my-2 flex items-center justify-between text-lg font-semibold text-white md:my-1`}
                  href={`${item?.shareableLink}${encodeURIComponent(
                    referralCode
                  )}`}
                  target="_blank"
                  onClick={() => addSocialShareActivity(item)}
                >
                  {/* <div> */}
                  <FontAwesomeIcon icon={item?.icon} size="m" />
                  {/* </div> */}
                </a>
              ))}
            </div>
          </div>
        ) : null}
        </>}
      </div>
    </div>
  );
}
