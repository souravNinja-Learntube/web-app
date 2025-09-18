import CNLogo from "../CNLogo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faFacebook,
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { allFooterLinks } from "./links";
import { Dialog } from "@headlessui/react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { requestNewCourse } from "../../redux/actions/userActivity";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import { IKImage } from "imagekitio-react";
import { getLeads } from "../../redux/actions/userSubscription";

const Footer = () => {

  const [openModal, setOpenModal] = useState(false);
  const user_name = useSelector((store) => store?.profileDetails?.name);
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const role_type = useSelector((store) => store?.useSubscription?.role_type);
  const email = useSelector((store) => store?.profileDetails?.email);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [language, setLanguage] = useState("english");
  const [details, setDetails] = useState({
    user_name,
    email,
    phone_number,
    course: "",
    description: "",
  });

  function inputHandler(type, value) {
    switch (type) {
      case "name":
        setDetails((prev) => ({ ...prev, user_name: value }));
        break;
      case "course":
        setDetails((prev) => ({ ...prev, course: value }));
        break;
      case "phone":
        setDetails((prev) => ({ ...prev, phone_number: value }));
        break;
      case "email":
        setDetails((prev) => ({ ...prev, email: value }));
        break;
      case "description":
        setDetails((prev) => ({ ...prev, description: value }));
        break;
      default:
        break;
    }
  }

  function handleLinkClick() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  async function requestFormHandler() {
    if (
      details.user_name &&
      details.course &&
      details.email &&
      details.phone_number &&
      language
    ) {
      const data = {
        name: details.user_name,
        course_required: details.course,
        email: details.email,
        phone_no: details.phone_number,
        course_description: details.description,
        language,
      };

      dispatch(
        requestNewCourse(
          data,
          (successObj) => {
            toast.success("Thank You For The suggestion!");
            setOpenModal(false);
            setDetails({
              user_name,
              email,
              phone_number,
              course: "",
              description: "",
            });
            navigate(-1);
          },
          (errObj) => {
            toast.error("Something Went Wrong, Try Again Later");
            setOpenModal(false);
            setDetails({
              user_name,
              email,
              phone_number,
              course: "",
              description: "",
            });
          }
        )
      );
    }
  }
  if (location.pathname !== "/pricing" && location.pathname !== '/hackathon' &&  !location.pathname.includes('/verify/certificate') && location.pathname !== '/knowledge-graph' ) {
    return (
      <>
        <div className="bottom-0 bg-midnight text-left text-center text-white">
          <div className="mx-4 flex flex-col gap-5 pt-5 md:hidden">
            <button
              onClick={() => {
                dispatch(
                  getLeads({
                    user_id: user_id ? user_id : 0,
                    user_plan: role_type ? role_type : "basic",
                    product_id: 3,
                    product_name: "LearnTubeX",
                    product_type: "subscription",
                    is_visit: false,
                  })
                );
                navigate("/pricing");
              }}
              className="flex items-center justify-center rounded bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 p-3 text-center text-sm font-bold text-black shadow-md transition duration-150 ease-in-out hover:bg-orange-400 hover:text-white hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-0 active:bg-yellow-400 active:shadow-lg"
            >
              <img
                className="mr-4 rounded-full md:h-8 md:w-8"
                alt="crown icon"
                src="https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860"
              />
              Upgrade To Pro
            </button>
            <div
              className="self-center"
              onClick={() =>
                window.open(
                  "https://play.google.com/store/apps/details?id=com.learntube",
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/banner/googleplayButton.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660911650301"
                }
                transformation={[
                  {
                    height: "110",
                    width: "110",
                  },
                ]}
                className="h-12"
              />
            </div>
          </div>

          <div className="ml-4 border-gray-800 py-5 text-left md:mx-6 md:py-10">
            <div className="grid cursor-pointer grid-cols-2 gap-3 md:flex md:flex-row md:items-start md:justify-center md:gap-10">
              <div className="hidden md:flex md:flex-row md:items-center md:gap-4 md:text-sm">
                <p
                  className="cursor-pointer md:justify-start"
                  onClick={() => navigate(allFooterLinks.termsConditions)}
                >
                  Terms and Conditions
                </p>
                <span className="text-md">&#183;</span>
                <p
                  className="cursor-pointer"
                  onClick={() => navigate(allFooterLinks.privacyPolicy)}
                >
                  Privacy Policy
                </p>
                <span className="text-md">&#183;</span>
                <p
                  className="cursor-pointer"
                  onClick={() => navigate(allFooterLinks.refundPolicy)}
                >
                  Refund Policy
                </p>
                <span className="text-md">&#183;</span>
                <p
                  className="cursor-pointer"
                  onClick={() => navigate(allFooterLinks.aboutUs)}
                >
                  Contact Us
                </p>
                <span className="text-md">&#183;</span>
                <p
                  className="cursor-pointer"
                  onClick={() => window.open(allFooterLinks.blogs)}
                >
                  Blogs
                </p>
              </div>
              <div className="hidden gap-5 md:flex md:w-1/5 md:flex-col">
                <button
                  onClick={() => {
                    dispatch(
                      getLeads({
                        user_id: user_id ? user_id : 0,
                        user_plan: role_type ? role_type : "basic",
                        product_id: 3,
                        product_name: "LearnTubeX",
                        product_type: "subscription",
                        is_visit: false,
                      })
                    );
                    navigate("/pricing");
                  }}
                  className="flex items-center justify-center rounded bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 p-3 text-center text-sm font-bold text-black shadow-md transition duration-150 ease-in-out hover:bg-orange-400 hover:text-white hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-0 active:bg-yellow-400 active:shadow-lg md:px-6 md:py-2.5 md:text-lg"
                >
                  <img
                    className="mr-2 rounded-full md:h-6 md:w-6"
                    alt="crown icon"
                    src="https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860"
                  />
                  Upgrade To Pro
                </button>
                <div
                  onClick={() =>
                    window.open(
                      "https://play.google.com/store/apps/details?id=com.learntube",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                      "https://assets.learntube.ai/files/banner/googleplayButton.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660911650301"
                    }
                    transformation={[
                      {
                        height: "110",
                        width: "110",
                      },
                    ]}
                    className="h-16"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="mx-6 mb-6 flex flex-col items-center justify-between border-b-2 border-gray-800 py-4 md:flex-row md:py-8 md:px-20 md:text-left">
            <div className="mb-4 md:mb-0">
              <h2 className="mb-2 text-lg font-bold md:text-xl">
                Didn't Find What You Are Looking For?
              </h2>
              <h5 className="text-xs md:text-sm">
                Help us Create The Best Course For You!
              </h5>
            </div>
            <button
              className="rounded border-2 px-4 py-2 hover:bg-gray-800 md:px-4 md:py-3"
              onClick={() => setOpenModal(true)}
            >
              Request a Course
            </button>
          </div>

          <div className="mx-3 mb-6 flex flex-row items-center justify-center gap-2 text-xs md:hidden">
            <a
              target="_blank"
              rel="noreferrer"
              href={allFooterLinks.termsConditions}
              className="md:justify-start"
            >
              Terms and Conditions
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href={allFooterLinks.privacyPolicy}
              className=""
            >
              Privacy Policy
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href={allFooterLinks.aboutUs}
              className=""
            >
              About Us
            </a>
          </div>

          <div className="flex flex-col items-center text-xs md:cursor-pointer md:flex-row md:items-center md:justify-between md:p-6 md:text-sm">
            <div className="ml-4 flex justify-start gap-8 md:hidden">
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.youtube}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon
                  className="md:transform md:hover:translate-y-2"
                  size="xl"
                  icon={faYoutube}
                />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.facebook}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faFacebook} />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.instagram}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faInstagram} />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.linkedin}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faLinkedin} />
              </a>
            </div>

            <div className="mt-4 ml-4 flex items-start justify-between gap-3 md:hidden">
              <div className="mr-2 text-white" >
                <a href="mailto:hello@careerninja.in">
                <FontAwesomeIcon size="xl" icon={faEnvelope} />
                <span className="text-white "> hello@careerninja.in</span>
                </a>
              </div>
              <a
                href={`https://api.whatsapp.com/send?phone=919160950649&text=I%20am%20interested%20in%20LearnTube`}
                target="_blank"
                rel="noreferrer"
                className="-ml-2 text-white"
              >
                <FontAwesomeIcon size="xl" icon={faWhatsapp} />
                <span className="text-white "> +91 9160950649</span>
              </a>
            </div>

            <p className="mt-2 text-supertiny md:hidden md:text-xs ">
              © 2022 CareerNinja
            </p>

            <div className="mt-3 flex-col" onClick={handleLinkClick}>
              <CNLogo textColor="white" />
              <p className="hidden text-supertiny md:block md:text-xs">
                © 2022 CareerNinja
              </p>
            </div>
            <div className="hidden md:flex">
              <div className="text-white md:mr-6">
                <a href="mailto:hello@careerninja.in">
                <FontAwesomeIcon size="xl" icon={faEnvelope} />
                <span className="font-bold text-white">
                  {" "}
                  hello@careerninja.in
                </span>
                </a>
              </div>
              <a
                target="_blank"
                rel="noreferrer"
                href={
                  "https://api.whatsapp.com/send?phone=919160950649&text=I%20am%20interested%20in%20LearnTube"
                }
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faWhatsapp} />
                <span className="font-bold text-white"> +91 9160950649</span>
              </a>
            </div>
            <div className="hidden justify-center md:flex">
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.youtube}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faYoutube} />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.facebook}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faFacebook} />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.instagram}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faInstagram} />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href={allFooterLinks.linkedin}
                className="text-white md:mr-6"
              >
                <FontAwesomeIcon size="xl" icon={faLinkedin} />
              </a>
            </div>
          </div>
        </div>
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          as="div"
          className="fixed inset-0 z-10 flex flex-col items-center justify-center overflow-y-auto md:mt-20 md:justify-start"
        >
          <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
          <Dialog.Title />
          <Dialog.Description />
          <div className="z-10 flex h-5/6 w-5/6 flex-col items-center justify-between overflow-y-auto rounded bg-white py-4 px-4 text-center shadow-2xl md:h-4/5 md:w-1/3 md:p-4">
            <h2 className="text-xl font-bold">Request A New Course</h2>
            <form action="" className="w-full">
              <div className="my-2 flex flex-col items-start justify-between">
                <label htmlFor="name" className="my-1 text-sm">
                  Name<sup className="text-red-500">*</sup>
                </label>
                <input
                  required
                  value={details.user_name}
                  type="text"
                  name="name"
                  id=""
                  className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                  onChange={(e) => inputHandler("name", e.target.value)}
                />
              </div>
              <div className="my-2 flex flex-col items-start justify-between">
                <label htmlFor="course" className="my-1 text-sm">
                  Course Required<sup className="text-red-500">*</sup>
                </label>
                <input
                  required
                  type="text"
                  name="course"
                  id=""
                  className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                  onChange={(e) => inputHandler("course", e.target.value)}
                />
              </div>
              <div className="my-2 flex flex-col items-start justify-between">
                <label htmlFor="phone" className="my-1 text-sm">
                  Contact No.<sup className="text-red-500">*</sup>
                </label>
                <input
                  required
                  value={details.phone_number}
                  type="text"
                  name="phone"
                  id=""
                  className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                  onChange={(e) => inputHandler("phone", e.target.value)}
                />
              </div>
              <div className="my-2 flex flex-col items-start justify-between">
                <label htmlFor="email" className="my-1 text-sm">
                  Email Id<sup className="text-red-500">*</sup>
                </label>
                <input
                  required
                  value={details.email}
                  type="text"
                  name="email"
                  id=""
                  className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                  onChange={(e) => inputHandler("email", e.target.value)}
                />
              </div>
              <div className="my-2 flex flex-col items-start justify-between">
                <label htmlFor="desc" className="my-1 text-sm">
                  Course Description
                </label>
                <textarea
                  required
                  value={details.description}
                  type="text"
                  name="desc"
                  id=""
                  className="w-full resize-none rounded bg-slate-100 px-2 py-1 text-sm"
                  onChange={(e) => inputHandler("description", e.target.value)}
                  rows={2}
                />
              </div>
              <div className="my-2 flex items-start justify-between">
                <div className="mr-2 flex w-1/2 flex-col items-start">
                  <label htmlFor="desc" className="my-1 text-sm">
                    Preferred Language<sup className="text-red-500">*</sup>
                  </label>
                  <select
                    name="preferred language"
                    id="language"
                    className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                    onChange={(e) => setLanguage(e?.target?.value)}
                  >
                    <option id="english">English</option>
                    <option id="hindi">Hindi</option>
                    <option id="tamil">Tamil</option>
                    <option id="telegu">Telegu</option>
                    <option id="kannada">Kannada</option>
                    <option id="bengali">Bengali</option>
                    <option id="other">Other</option>
                  </select>
                </div>
                {language == "Other" && (
                  <div className="flex flex-col items-start">
                    <label htmlFor="desc" className="my-1 text-sm">
                      Language<sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="text"
                      name="other"
                      id="other-language"
                      className="w-full rounded bg-slate-100 px-2 py-1 text-sm"
                    />
                  </div>
                )}
              </div>
            </form>
            <div className="flex w-full items-center justify-between px-4 md:w-2/3">
              <button
                onClick={() => requestFormHandler()}
                className="rounded bg-cn_green px-3 py-2 font-bold text-white"
              >
                Request
              </button>
              <button
                onClick={() => setOpenModal(false)}
                className="rounded border-2 border-cn_green px-3 py-2 font-bold text-cn_green"
              >
                Cancel
              </button>
            </div>
          </div>
        </Dialog>
      </>
    );
  } else {
    return <></>;
  }
};

export default Footer;
