import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useSearchParams, useNavigate } from "react-router-dom"

export default function Redirect() {

    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()

    const last_visited_skill_slug = useSelector(store => store?.userActivity?.last_visited_skill_slug)
    const last_visited_course_slug = useSelector(store => store?.userActivity?.last_visited_course_slug)
    const last_visited_content = useSelector(store => store?.userActivity?.last_visited_content)
    const redirect_type = useSelector(store => store?.userActivity?.redirect_type)
    console.log('redirect' , window.location);
    useEffect(() => {
        console.log('redirect' , last_visited_skill_slug  , last_visited_course_slug , last_visited_content ,  redirect_type)
        if (searchParams.get("code")) {
            if (redirect_type == 'google_contacts_leaderboard') {
                console.log('redirect 1');
                navigate(`/courses?leaderboard_code=${searchParams.get('code')}`, { replace: true })
            }
            else if (redirect_type === 'google_contacts' || redirect_type === "certificate_share" || redirect_type === "skill_certificate_share") {
               navigate(`${last_visited_skill_slug}?code=${searchParams.get('code')}`, { replace: true })
               console.log('redirect 2');
            } else if (redirect_type === 'linkedin_content_player') {
                console.log('redirect 3');
               navigate(`${last_visited_content}?code=${searchParams.get('code')}&linkedin_share=true`, { replace: true })
            }
            else if(redirect_type?.type === "linkedin_content_player_notes"){
                navigate(`${last_visited_content}?code=${searchParams.get('code')}&linkedin_share=true`, { replace: true })
            }
            else if(redirect_type?.type === "linkedin_content_player_badge"){
                navigate(`${last_visited_content}?code=${searchParams.get('code')}&linkedin_share=true`, { replace: true })
            }

            else if(redirect_type?.type === "linkedin_content_player_learnings"){
                navigate(`${last_visited_content}?code=${searchParams.get('code')}&linkedin_share=true`, { replace: true })
            }
            else {
                console.log('redirect 4');
                navigate(`${last_visited_course_slug}?code=${searchParams.get('code')}`, { replace: true })
            }
        } else {
            console.log('redirect 5');
            navigate("/courses", { replace: true })
        }
    }, [])

    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold">Redirecting...</h2>
        </div>
    )
}