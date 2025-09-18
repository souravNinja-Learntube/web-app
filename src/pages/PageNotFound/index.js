import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const PageNotFound = () => {

  const navigate = useNavigate()
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (timer > 2) {
      return
    }
    const timerID = setInterval(() => {
      setTimer(prev => prev + 1)
    }, 1000)

    return () => clearInterval(timerID)
  }, [timer])

  useEffect(() => {
    setTimeout(() => {
      navigate("/", { replace: true })
    }, 3000)
  }, [])

  return (
    <div
      className="
    flex
    items-center
    justify-center
    w-screen
    h-screen
   bg-gradient-to-r from-[#47C8D6] to-white-300
  "
    >
      <div className="px-40 py-20 bg-white rounded-md shadow-xl">
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-blue-600 text-9xl">404</h1>

          <h6 className="mb-2 text-2xl font-bold text-center text-gray-800 md:text-3xl">
            <span className="text-red-500">Oops!</span> Page not found
          </h6>

          <p className="mb-4 text-center text-gray-500 md:text-lg">
            The page you’re looking for doesn’t exist.
          </p>

          <div className='w-full h-5 rounded-xl mb-8'>
            <div className='h-5 bg-cn_green rounded-xl transition-all ease-in-out' style={{ width: `${timer * 50}%` }}></div>
          </div>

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
};

export default PageNotFound;