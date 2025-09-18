import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { userActivity } from "../../../common/constants"
import { createReplyForFaq } from "../../../redux/actions/contentPayer"
import { addUserActivity } from "../../../redux/actions/profileDetails"
import { toast } from 'react-toastify';

export default function DoubtsReply({ setShowReplyData, replyData }) {
    const [currentReplyData, setCurrentReplyData] = useState("")
    const [reply, setReply] = useState(replyData['faq_replies'] ? replyData['faq_replies'].sort((a, b) => b.created_at - a.created_at) : [])
    const user_id = useSelector(store => store?.profileDetails?.id)
    const user_name = useSelector(store => store?.profileDetails.name)
    const profile_image = useSelector(store => store?.profileDetails.profile_image)
    const { contentId } = useParams()
    const dispatch = useDispatch()

    function replyHandler() {
        dispatch(createReplyForFaq(replyData?.id, user_id, contentId, currentReplyData, successObj => {
            if(successObj === null){
                toast.error("You have already answered this question!!");
            }
            // dispatch(addUserActivity(user_id, userActivity.ANSWER_DOUBT, null, false))
            else{
            setCurrentReplyData("")
            setReply(prev => [{ ...successObj, faq_reply_owner: { name: user_name } }, ...prev])
            }
        }))
    }

    return (
        <div className="flex flex-col w-full justify-start items-center mt-1 mb-4 relative">
            <button className="text-[#68DF5B] absolute top-0 left-4" onClick={() => setShowReplyData(false)}> {`< Back To All Doubts`}</button>
            <div className="pt-12 w-full flex flex-col justify-start items-center mb-4">
                <h3 className="font-bold text-2xl">{replyData['faq-question']}</h3>
            </div>
            <div className="write-doubts flex w-full justify-start items-center relative">
                <img src={profile_image} alt="user-avataar" className="w-7 h-7 rounded-full border-2 border-cyan-500 mr-2 md:mr-4 md:w-10 md:h-10 md:p-0.5 hidden md:block" />
                <textarea name="" id="" cols="10" rows={window.innerWidth > 768 ? '2' : '3'} className={`w-full rounded-l pr-3 py-1 bg-slate-200 focus:outline-none pl-3 resize-none md:w-4/5 text-xs md:text-base`} placeholder={`Write A Reply`} value={currentReplyData} onChange={(e) => setCurrentReplyData(e.target.value)}></textarea>
            </div>
            <button disabled={currentReplyData.length > 0 ? false : true} className="bg-orange-500 py-2 px-3 rounded my-3 text-white hover:bg-yellow-500 font-semibold disabled:bg-zinc-400 md:py-1" onClick={replyHandler}>Leave A Reply</button>
            {reply && reply.map(item => (

                <div className="write-doubts flex p-3 w-full rounded-lg justify-start items-center relative my-1 border-2 border-slate-200" key={item.id}>
                    {/* <img src="https://cdn.pixabay.com/photo/2015/12/13/12/58/yoda-1091030__340.jpg" alt="user-avataar" className="w-5 h-5 rounded-full border-2 border-cyan-500 mr-2 md:mr-4 md:w-10 md:h-10 md:p-0.5 hidden md:block" /> */}
                    <div>
                        <small className="text-slate-400">{item.faq_reply_owner.name} - {(new Date(item.created_at)).toLocaleString()}</small>
                        <p className="text-lg font-semibold">{item.reply}</p>
                    </div>
                </div>

            ))}
        </div>
    )
}