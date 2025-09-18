import { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';
import { useSearchParams } from 'react-router-dom';
import Banner from './assets/bg.jpg';
import Sign from './assets/sign.png';
import Logo from './assets/logo.png';
import BlurCert from './assets/blurCert.png';
import { exportComponentAsPNG } from 'react-component-export-image';

const Certificate = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const certificatetRef = useRef();
  const user_name = searchParams.get('user_name');
  const certificate_name = searchParams.get('certificate_name');
  const unique_certificate_id = searchParams.get('unique_certificate_id');
  const created_at = parseInt(searchParams.get('created_at'));

  return (
    <>
      <button
        // disabled={progress !== 100}
        className=" bg-orange-400 mx-auto mt-5 text-white md:p-3 p-2 text-xs md:text-lg font-semibold  flex justify-center items-center shadow hover:bg-orange-500 focus:outline-none md:focus:ring-2 md:focus:ring-orange-500 md:focus:ring-offset-2 md:focus:ring-offset-orange-200  disabled:bg-slate-400"
        onClick={() => {
          exportComponentAsPNG(certificatetRef, {
            fileName: 'Certificate',
            html2CanvasOptions: {
              backgroundColor: '#13171a',
              onclone: (clonedDoc) => {
                clonedDoc.getElementById('legend').style.visibility = 'visible';
              },
            },
          });
        }}
      >
        <FontAwesomeIcon icon={faTrophy} /> &nbsp; Download Certificate
      </button>
      <img src={BlurCert} alt="Blur Certificate" className="w-2/3 mx-auto mt-5  shadow-md rounded-md"  />
     
      <div
        className=" py-12 bg-no-repeat  bg-contain bg-center flex flex-col text-white text-center"
        //   style={{ backgroundImage: `url('${Banner}')`, width: '1123px', height: '794px'}}
        style={{
          backgroundImage: `url('${Banner}')`,
          width: '1123px',
          height: '790px',
          visibility: 'hidden',
          position: 'absolute',
          left: '-1000px',
          top: 'auto',
        }}
        ref={certificatetRef}
        id="legend"
      >
        <div
          className="py-12 bg-contain w-40 bg-no-repeat bg-center mt-3  mx-auto"
          style={{ backgroundImage: `url('${Logo}')` }}
        ></div>
        <h1 className="text-6xl font-light italic font-['Time'] mt-2">
          Certificate of Completion
        </h1>
        <h2 className="text-2xl font-light italic font-['Time'] my-5">
          This certificate is presented to
        </h2>
        <h2 className="text-6xl  my-4 font-bold">{user_name}</h2>
        <h2 className="text-2xl font-light italic font-['Time'] my-4">
          for successfully completing {certificate_name} on{' '}
          {new Date(created_at).toLocaleDateString()}.
        </h2>
        <div
          className="py-12 bg-contain bg-no-repeat bg-center w-40 mx-auto"
          style={{ backgroundImage: `url('${Sign}')` }}
        ></div>
        <h2 className="text-2xl font-normal font-['Time'] my-2">
          Shronit Ladhani
        </h2>
        <h2 className="text-2xl font-bold font-['Time'] my-3">
          Founder and CEO, CareerNinja
        </h2>
        <h2 className="text-base font-medium  my-5">{unique_certificate_id}</h2>
      </div>
    </>
  );
};

export default Certificate;