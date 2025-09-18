import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react';

const ComingSoonPage = () => {
    const [subscribeToNotify, setSubscribeToNotify] = useState(false);

    const handleNotifyMeClick = (e) => {
        if (!subscribeToNotify) {
            setSubscribeToNotify(true);
        }
    }

    return (
        <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-r from-yellow-200 to-yellow-500">
            <div className="md:px-40 md:py-20 p-10  bg-white rounded-md shadow-xl">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-blue-600 text-5xl animate-spin mb-5 ">
                        <FontAwesomeIcon icon={faScrewdriverWrench} />
                    </h1>

                    <h6 className="mb-2 text-2xl font-bold text-center text-gray-800 md:text-3xl">
                        <span className="text-teal-600">Hang Tight!</span> Coming Soon
                    </h6>

                    <p className='mb-8 text-gray-500 md:text-lg text-center'>We are currently working hard on this feature!</p>
                    {
                        !subscribeToNotify ?
                            <button onClick={handleNotifyMeClick} className='mb-8 text-sm border-2 border-teal-600 rounded p-2 font-bold md:hover:bg-teal-600 md:hover:text-white '>
                                Notify Me
                            </button>
                            :
                            <p className='mb-8 text-sm p-2 font-bold'>
                                You Will Be Notified Soon.
                            </p>

                    }
                    <Link
                        to="/"
                        className="px-6 py-2 text-sm font-semibold text-blue-800 bg-blue-100"
                    >
                        Go back home
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ComingSoonPage;