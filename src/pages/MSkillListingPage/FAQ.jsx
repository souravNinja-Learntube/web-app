import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';

const Accordion = ({ title, children, id }) => {
  const [isActive, setIsActive] = useState(false);
 

  useEffect(() => {
    if (id === 0) {
      setIsActive(true);
    }
  }, [id]);

  const handleAccordionChange = () => {
    setIsActive(!isActive);
  };


  return (
    <div>
      <div
        className={`flex  cursor-pointer items-center justify-between rounded border-2 bg-[#FBFBFB] p-2 font-semibold shadow-lg transition-all duration-200 ease-in-out hover:shadow-xl md:flex-row`}
        onClick={handleAccordionChange}
      >
        <div className="z-100 flex w-full items-center justify-between text-left text-xs md:w-auto md:text-base ">
          <h3 className={`w-auto `}>{title}</h3>
        </div>
        <div className="relative ml-1 flex  w-full items-center justify-end md:w-auto md:justify-center">
          <div
            className={`mt-1 flex items-center justify-around md:my-0 `}
          ></div>
          <button className="ml-4 cursor-pointer  text-center  ">
            <FontAwesomeIcon
              icon={isActive ? faMinus : faPlus}
            // className={`${isActive ? 'text-[#F1870A]' : ''}`}
            />
          </button>
        </div>
      </div>
      {isActive && <div className=" border-x-2 shadow-lg">{children}</div>}
    </div>
  );
};


export default function FAQ({ data }) {

  function sortFaq(faqData){

    faqData.sort((a,b)=> {
     
      
      let x = a.faq_question;
      let y = b.faq_question;

      let new_x = x[0];
      let new_y = y[0];

      if(parseInt(x[1])>=0 &&  parseInt(x[1])<=9)
      new_x+= x[1];

      if(parseInt(y[1])>=0 &&  parseInt(y[1])<=9 )
      new_y+= y[1];
      //console.log(new_x , new_y);
      if(parseInt(new_x) < parseInt(new_y))
      return -1;
      else if(parseInt(new_x) === parseInt(new_y))
      return 0;
      return 1; 
    })
   
    return faqData;
  }

  
  return (
    <div>
      <h1 className="mt-[55px] mb-[20px]  text-lg font-bold md:text-2xl">
        FAQ{' '}
      </h1>

      <div className="space-y-2">
        {sortFaq(data).map((faq, id) => (
          <Accordion title={faq?.faq_question} key={id} id={id}>
            <ul className="p-2" dangerouslySetInnerHTML={{ __html: faq?.faq_answer }}></ul>
            {/* <a href='#' class='text-blue-500 underline'> yo yo</a> */}
          </Accordion>
        ))}
      </div>
    </div>
  );
}
