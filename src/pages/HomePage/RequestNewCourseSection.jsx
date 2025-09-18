import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { requestNewCourse } from "../../redux/actions/userActivity"
import { toast } from "react-toastify"
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';

export default function RequestCourseSection() {

    const user_name = useSelector(store => store?.profileDetails?.name)
    const email = useSelector(store => store?.profileDetails?.email)
    const phone_number = useSelector(store => store?.profileDetails?.['phone-number'])
    const dispatch = useDispatch()
    const [details, setDetails] = useState({
        user_name,
        email,
        phone_number,
        course: "",
        description: ""
    })
    const [language, setLanguage] = useState('english')

    function inputHandler(type, value) {
        switch (type) {
            case "name":
                setDetails(prev => ({ ...prev, user_name: value }))
                break;
            case "course":
                setDetails(prev => ({ ...prev, course: value }))
                break;
            case "phone":
                setDetails(prev => ({ ...prev, phone_number: value }))
                break;
            case "email":
                setDetails(prev => ({ ...prev, email: value }))
                break;
            case "description":
                setDetails(prev => ({ ...prev, description: value }))
                break;
            default:
                break;
        }
    }

    async function requestFormHandler() {
        if (details.user_name && details.course && details.email && details.phone_number && language) {

            const data = {
                name: details.user_name,
                course_required: details.course,
                email: details.email,
                phone_no: details.phone_number,
                course_description: details.description,
                language
            }

            dispatch(requestNewCourse(data, successObj => {
                toast.success("Thank You For The suggestion!")
                setDetails({
                    user_name,
                    email,
                    phone_number,
                    course: "",
                    description: ""
                });
                Mixpanel.track(Constants.Mixpanel.REQUEST_COURSE_SUBMIT, {
                    distinct_id: email
                });
            }, errObj => {
                toast.error("Something Went Wrong, Try Again Later")
                setDetails({
                    user_name,
                    email,
                    phone_number,
                    course: "",
                    description: ""
                })
            }))
        }
    }

    return (
        <div className='bg-white md:w-2/4 md:h-4/5 w-full h-5/6 rounded flex flex-col justify-between py-4 px-4 items-center md:p-4 text-center shadow-2xl mx-auto'>
            <form action="" className='w-full grid grid-cols-2 gap-x-4'>
                <div className='flex flex-col justify-between items-start my-2'>
                    <label htmlFor="name" className='text-sm my-1'>Name<sup className='text-red-500'>*</sup></label>
                    <input required value={details.user_name} type="text" name="name" id="" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' onChange={(e) => inputHandler("name", e.target.value)} />
                </div>
                <div className='flex flex-col justify-between items-start my-2'>
                    <label htmlFor="phone" className='text-sm my-1'>Contact No.<sup className='text-red-500'>*</sup></label>
                    <input required value={details.phone_number} type="text" name="phone" id="" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' onChange={(e) => inputHandler("phone", e.target.value)} />
                </div>
                <div className='flex flex-col justify-between items-start my-2'>
                    <label htmlFor="email" className='text-sm my-1'>Email Id<sup className='text-red-500'>*</sup></label>
                    <input required value={details.email} type="text" name="email" id="" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' onChange={(e) => inputHandler("email", e.target.value)} />
                </div>
                <div className='flex flex-col justify-between items-start my-2'>
                    <label htmlFor="course" className='text-sm my-1'>Course Required<sup className='text-red-500'>*</sup></label>
                    <input required type="text" name="course" id="" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' onChange={(e) => inputHandler("course", e.target.value)} />
                </div>
                <div className='flex flex-col justify-between items-start my-2 col-span-2'>
                    <label htmlFor="desc" className='text-sm my-1'>Course Description</label>
                    <textarea required value={details.description} type="text" name="desc" id="" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full resize-none' onChange={(e) => inputHandler("description", e.target.value)} rows={2} />
                </div>
                <div className='flex justify-between items-start my-2 col-span-2'>
                    <div className='flex flex-col w-1/2 items-start mr-2'>
                        <label htmlFor="desc" className='text-sm my-1'>Preferred Language<sup className='text-red-500'>*</sup></label>
                        <select name='preferred language' id='language' className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' onChange={(e) => setLanguage(e?.target?.value)}>
                            <option id='english'>English</option>
                            <option id='hindi'>Hindi</option>
                            <option id='tamil'>Tamil</option>
                            <option id='telegu'>Telegu</option>
                            <option id='kannada'>Kannada</option>
                            <option id='bengali'>Bengali</option>
                            <option id='other'>Other</option>
                        </select>
                    </div>
                    {language == 'Other' && <div className='flex flex-col items-start'>
                        <label htmlFor="desc" className='text-sm my-1'>Language<sup className='text-red-500'>*</sup></label>
                        <input type="text" name="other" id="other-language" className='border-2 border-cn_green px-2 py-1 rounded md:text-base text-xs w-full' />
                    </div>}
                </div>
            </form>
            <div className='flex justify-center items-center w-full md:w-2/3 px-4 my-6'>
                <button onClick={() => requestFormHandler()} className="bg-cn_green text-white px-3 py-2 rounded font-bold" >Request</button>
            </div>
        </div>
    )
}