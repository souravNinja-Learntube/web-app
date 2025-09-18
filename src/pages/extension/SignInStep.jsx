import SignInHero from './assets/signIn.svg'
import { faGoogle } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function SignInStep() {
    return (
        <div className="flex flex-col justify-start items-start p-4 w-full h-full">
            <h2 className="text-4xl font-bold text-left pt-6">Sign In</h2>
            <div className="flex justify-between items-center">
                <div className='w-1/2 h-1/2'>
                    <p>Thanks For Installing Our Extension! To Get The Most Out Of Your Learning Experience, We Strongly Recommend Sign-in</p>
                    <br />
                    <p>Keep Your Progress Synced Across Careerninja's Various Platforms and Access Learning From Anywhere, Anytime.</p>
                </div>
                <div className='w-1/2 h-auto'>
                    <object type="image/svg+xml" data={SignInHero} aria-label="SignInHero" className="w-full h-full object-cover" />
                </div>
            </div>
            <div className='pt-16 w-full flex justify-center items-center'>
                <button className=" flex justify-between items-center bg-orange-400 hover:bg-orange-500 text-white rounded-xl font-semibold py-2 px-4">
                    <FontAwesomeIcon icon={faGoogle} className="mr-4" size='lg' />
                    <p className='text-xl'>Sign In With Google</p>
                </button>
            </div>
        </div>
    )
}