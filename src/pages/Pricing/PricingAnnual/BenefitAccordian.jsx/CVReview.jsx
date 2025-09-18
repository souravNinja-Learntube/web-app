import { Listbox, Transition } from '@headlessui/react';
import React, { useEffect, useState } from 'react'
import { cvData } from '../Data';
import Spinner from '../../../../components/Spinner';
import CvLoader from './CvLoader';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const CVReview = () => {
    const [selectedCv , setSelectedCv] = useState(cvData?.[0]?.domain_name);
    const [cvRendered , setCvRendered] = useState({isBefore: true , before_image : '' , after_image : '' })
  
   
    useEffect(()=>{

        const cvDomain = cvData?.filter((item)=> item?.domain_name === selectedCv)
        console.log('selected1' , cvDomain)
        setCvRendered((prev)=> ({...prev , isBefore: true , before_image : cvDomain?.[0]?.before_image ,after_image : cvDomain?.[0]?.after_image }))

    },[selectedCv])

    console.log('selected' , cvRendered)
    
  return (
    <div className='w-full px-2 py-2 bg-[#C2F0FF] flex flex-col justify-center items-center'>
            <div className="mb-3 w-full ">
              <Listbox
                as="div"
                className=""
                value={selectedCv}
                onChange={setSelectedCv}
              >
                {({ open }) => (
                  <>
                    <div className="relative z-[9999]">
                      <span className="inline-block w-full rounded-md shadow-sm">
                        <Listbox.Button className="focus:shadow-outline-sky relative w-full cursor-default rounded-md border border-pricing_blue bg-[#C2F0FF] py-2 pl-3 pr-10 text-left transition duration-150 ease-in-out focus:border-sky-300 focus:outline-none sm:text-sm sm:leading-5">
                          <span className=" text-pricing_blue font-medium md:text-lg">{selectedCv} Resumes</span>
                          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                            <svg
                              className="h-5 w-5 text-pricing_blue"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                            >
                              <path
                                d="M7 7l3-3 3 3m0 6l-3 3-3-3"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </Listbox.Button>
                      </span>

                      <Transition
                        show={open}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                        className="absolute mt-1 w-full rounded-md bg-white shadow-lg"
                      >
                        <Listbox.Options
                          static
                          className="shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
                        >
                          {cvData?.map((reason) => (
                            <Listbox.Option value={reason?.domain_name}>
                              {({ selected, active }) => (
                                <div
                                  className={`${
                                    active
                                      ? "bg-sky-600 text-white"
                                      : "text-gray-900"
                                  } relative cursor-default select-none py-2 pl-8 pr-4`}
                                >
                                  <span
                                    className={`${
                                      selected ? "font-semibold" : "font-normal"
                                    } block truncate`}
                                  >
                                    {reason?.domain_name}
                                  </span>
                                  {selected && (
                                    <span
                                      className={`${
                                        active ? "text-white" : "text-sky-600"
                                      } absolute inset-y-0 left-0 flex items-center pl-1.5`}
                                    >
                                      <svg
                                        className="h-5 w-5"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                      >
                                        <path
                                          fillRule="evenodd"
                                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                          clipRule="evenodd"
                                        />
                                      </svg>
                                    </span>
                                  )}
                                </div>
                              )}
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </Transition>
                    </div>
                  </>
                )}
              </Listbox>
            </div>
            <div className='w-full flex flex-row justify-center items-center bg-white rounded-lg px-1 py-1'>
                <button className={`w-1/2 flex flex-row justify-center items-center px-2 py-2 bg-white rounded-lg ${cvRendered?.isBefore && 'border-2 shadow-lg'}`} onClick={(e)=> setCvRendered((prev)=> ({...prev , isBefore : true}))}>
                    <div className='text-md md:text-lg font-medium mr-1 md:mr-4'>
                        Before
                    </div>
                    <div className='text-[10px] md:text-xs text-start text-[#8F8F8F]'>
<span className='text-pricing_blue font-medium'>3/10</span> chance of <br/> getting hired
                    </div>
                </button>
                <button className={`w-1/2 flex flex-row justify-center items-center px-2 py-2 bg-white rounded-lg ${!cvRendered?.isBefore && 'border-2 shadow-lg'}`} onClick={(e)=> setCvRendered((prev)=> ({...prev , isBefore : false}))}>
                    <div className='text-md  md:text-lg  font-medium mr-2 md:mr-4'>
                        After
                    </div>
                    <div className='text-[10px] md:text-xs text-start text-[#8F8F8F]'>
<span className='text-pricing_blue font-medium'>9/10</span> chance of <br/> getting hired
                    </div>
                </button>
            </div>
            <LazyLoadImage
                src={cvRendered?.isBefore ? cvRendered?.before_image : cvRendered?.after_image}
                alt=""
                effect="blur"
                className="w-full rounded-lg mt-2"
                width={'100%'}
                height={'100%'}
                style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                placeholderSrc={'/img/cv-small.webp'}
                />
            {/* <img src={} className='mt-2 w-full rounded-lg contain'></img> */}
    </div>
  )
}

export default CVReview
