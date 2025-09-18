import { useEffect } from "react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams, useSearchParams } from "react-router-dom"
import { toast } from 'react-toastify'
import { IKImage } from "imagekitio-react"
import CNLogo from "../../components/CNLogo"
import Spinner from '../../components/Spinner';
import { FacebookShareButton, LinkedinShareButton, WhatsappShareButton, TwitterShareButton } from "react-share";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCopy, faDownload } from "@fortawesome/free-solid-svg-icons"
import { downloadCertificate, generateCertificate, getLinkFromBuffer } from "../../utils/generateCertificate"
import { allFooterLinks } from "../../components/Footer/links"
import { getCertificateUuid, getNodeShareCertificateDetails, getNodeShareCertificateLink, getShareCertificateDetails, getShareCertificateLink, getShareSkillCertificateDetails, getShareSkillCertificateLink } from "../../redux/actions/certificate"
import { getNodeCertificateDetails } from "../../redux/actions/knowledgeGraph"

export default function ShareCertificate() {

    const [certificateDetails, setCertificateDetails] = useState(null)
    const [certificateImage , setCertificateImage] = useState('');
    const {type, ref} = useParams();
    // const [userName, setUsername] = useState(null)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [verifyCertificateUrl , setVerifyCertificateUrl] = useState({});

    useEffect(() => {
        if(type === 'mskill'){
            if (ref) {
                dispatch(getShareCertificateDetails(ref, successObj => {
                    setCertificateDetails(successObj)
                    dispatch(getCertificateUuid(successObj?.id , "mskill" ,(data1)=>{
                        setVerifyCertificateUrl(data1?.data?.url);
                      },(err1)=>{} ))
                }))
                dispatch(getShareCertificateLink(ref ,'image' , res => {
                    let linkPromise = getLinkFromBuffer(res);
                    linkPromise.then((link)=> setCertificateImage(link))
            

                }))
            }
        }
        else if(type === 'kg'){
            if (ref) {
                dispatch(getNodeShareCertificateDetails(ref, successObj => {
                    setCertificateDetails(successObj)
                    dispatch(getCertificateUuid(successObj?.id  , "kg" ,(data1)=>{
                        setVerifyCertificateUrl(data1?.data?.url);
                      },(err1)=>{} ))
                }))
                dispatch(getNodeShareCertificateLink(ref, res => {
                    let linkPromise = getLinkFromBuffer(res);
                    linkPromise.then((link)=> setCertificateImage(link))
            

                }))
            }
        }
        else{
            if(ref){
                dispatch(getShareSkillCertificateDetails(ref, successObj => {
                    setCertificateDetails(successObj)
                    dispatch(getCertificateUuid(successObj?.id  , "skill" ,(data1)=>{
                        setVerifyCertificateUrl(data1?.data?.url);
                      },(err1)=>{} ))
                }))
                dispatch(getShareSkillCertificateLink(ref ,'image' , res => {
                    let linkPromise = getLinkFromBuffer(res);
                    linkPromise.then((link)=> setCertificateImage(link))
            

                }))
            }
        }
    }, [])

    const copyTextHandler = (link) => {
        navigator.clipboard.writeText(link)
        toast.success("Link Copied To Clipboard!")
    }


    return (
        <div className="w-full h-full flex flex-col justify-start items-center">
            <div className="scale-150 my-4 md:mb-2 md:scale-100">
                <CNLogo />
            </div>
            {certificateDetails ? <div className="flex flex-col justify-center items-start md:items-center p-4">
                <h2 className="font-bold text-lg md:text-2xl my-2">{certificateDetails?.name ? certificateDetails?.name : "User"}'s Certificate</h2>
                {
                    
                    ( certificateDetails?.certificate_image_link === "" ? <img src={certificateImage} alt="user image" className="w-full md:h-2/3 md:w-2/3 rounded-lg" /> : <img src={certificateDetails?.certificate_image_link} alt="user image" className="w-full md:h-2/3 md:w-2/3 rounded-lg" />) 

                        
                }
                {type !== 'kg' && <><p className="font-semibold mt-4">Course: </p>
                <div className="flex cursor-pointer" onClick={() => navigate(`/${certificateDetails?.course_data?.course_slug}/${certificateDetails?.course_data?.skill_slug}`)}>
                    {
                        type === "mskill" ? <p className="text-[#10A756] font-semibold">{certificateDetails?.course_data?.['skill-name']} <span className="text-black font-bold text-lg">&gt;</span> {certificateDetails?.course_data?.['mSkill-name']}</p>
                        :   <p className="text-[#10A756] font-semibold">{certificateDetails?.course_data?.['course-name']} <span className="text-black font-bold text-lg">&gt;</span> {certificateDetails?.course_data?.['skill-name']}</p>
                    }
                  
                </div></>}
                <div className="flex justify-between items-center w-full md:w-1/2 my-3">
                    <div>
                        <LinkedinShareButton
                            url={verifyCertificateUrl}
                            title={"Learntube - Now you can learn anything from anywhere by using CareerNinja's LearnTube App."}
                            className="md:mr-6 mr-4 text-gray-500">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={`https://assets.learntube.ai/files/Content_player/linkedinIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657788903033`}
                                className="w-9 h-9"
                                transformation={[{
                                    "height": "60",
                                    "width": "60",
                                }]}
                            />
                        </LinkedinShareButton>
                        <FacebookShareButton
                            url={verifyCertificateUrl}
                            quote={"Learntube - Now you can learn anything from anywhere by using CareerNinja's LearnTube App."}
                            hashtag="#learntube"
                            className="md:mr-6 mr-4 text-gray-500">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={`https://assets.learntube.ai/files/Content_player/facebookIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657788903110`}
                                className="w-9 h-9"
                                transformation={[{
                                    "height": "60",
                                    "width": "60",
                                }]}
                            />
                        </FacebookShareButton>
                        <WhatsappShareButton
                            url={verifyCertificateUrl}
                            title={"Learntube - Now you can learn anything from anywhere by using CareerNinja's LearnTube App."}
                            className="md:mr-6 mr-4 text-gray-500">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={`https://assets.learntube.ai/files/Content_player/whatsappIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657788903358`}
                                className="w-9 h-9"
                                transformation={[{
                                    "height": "60",
                                    "width": "60",
                                }]}
                            />
                        </WhatsappShareButton>
                        <TwitterShareButton
                            title={"Learntube - Now you can learn anything from anywhere by using CareerNinja's LearnTube App."}
                            url={verifyCertificateUrl}
                            via={"CareerNinjaIn"}
                            hashtags={["learntube", "careerninja"]}
                            className="md:mr-6 mr-4 text-gray-500">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={`https://assets.learntube.ai/files/Content_player/twitterIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657788903140`}
                                className="w-9 h-9"
                                transformation={[{
                                    "height": "60",
                                    "width": "60",
                                }]}
                            />
                        </TwitterShareButton>
                    </div>
                    <div>
                        <FontAwesomeIcon icon={faCopy} className="border-2 border-[#10A756] text-[#10A756] p-2 rounded-full mx-1" size="m" onClick={() => copyTextHandler(verifyCertificateUrl)} />
                        <FontAwesomeIcon icon={faDownload} className="border-2 border-[#10A756] text-[#10A756] p-2 rounded-full mx-1" size="m" onClick={() => dispatch(downloadCertificate(certificateImage))} />
                        {/* <FontAwesomeIcon icon={faDownload} /> */}
                    </div>
                </div>
            </div>
                :
                <Spinner />
            }
            <div className="bg-[#D6FFCB] w-[90%] md:w-1/2 p-4 m-5 rounded-lg flex flex-col justify-between items-center">
                <div className="flex justify-between items-center w-full">
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={`https://assets.learntube.ai/files/Content_player/image.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657967058359`}
                        className="w-1/2 h-1/2 md:w-1/3 md:h-1/3"
                        transformation={[{
                            "height": "60",
                            "width": "60",
                        }]}
                    />
                    <h2 className="ml-4 font-semibold md:text-lg">
                        Want to get <span className="text-[#FF4A00]">certified</span> for free? Pick from 1000+ courses & <span className="text-[#FF4A00]">upgrade your career!</span>
                    </h2>
                </div>
                <button className="w-full py-2 px-2 rounded-3xl my-4 bg-[#35CA0F] text-white font-bold md:w-1/2 md:text-xl md:py-3" onClick={() => navigate('/courses')}>Start Learning For Free!</button>
                <small className="text-[#35CA0F] font-bold">1000+ Certifications & Expert Advice</small>
            </div>
            <small className="font-semibold mb-3">Do you have questions? <a href={allFooterLinks.whatsapp} className="text-[#35CA0F]">Contact us on WhatsApp</a></small>
        </div>
    )
}