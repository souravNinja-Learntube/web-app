import { useNavigate } from "react-router-dom";


const JumbotronCta = ({ showCta, imageUrl, bg, bannerTxt, bannerTitle, bannerSubtitle }) => {
    const navigate = useNavigate();
    return (
        <div className={`flex shadow-lg ${bg} text-gray-700 cursor-pointer`} onClick={(e) => { showCta && navigate('/login', { replace: true }) }}>
            <div className="pl-4 pt-5 h-42 md:pl-14 md:pt-12">
                <h1 className="font-bold text-xl md:text-4xl">{bannerTitle}</h1>
                <h4 className="font-semibold text-lg md:text-2xl">{bannerSubtitle}</h4>
                <h6 className="font-normal text-xs md:text-xl md:pr-4 mb-2">
                    {bannerTxt}
                </h6>
                {
                    showCta &&
                    <button
                        type="button"
                        className="inline-block px-3 py-1 md:px-6 md:py-2.5 mb-4 md:mt-4 bg-orange-400 text-white md:font-medium text-xs leading-tight uppercase rounded shadow-md focus:shadow-lg focus:outline-none focus:ring-0 active:bg-yellow-800 active:shadow-lg transition duration-150 ease-in-out hover:bg-yellow-300 hover:text-black font-bold"
                        data-mdb-ripple="true"
                        data-mdb-ripple-color="light"
                        onClick={(e) => navigate('/login', { replace: true })}
                    >
                        Get Started
                    </button>}
            </div>
            <div className="md:w-1/5 ml-auto p-2">
                <img className="" src={`${imageUrl}`} alt="CN Banner" />
            </div>
        </div>
    );
}

export default JumbotronCta;