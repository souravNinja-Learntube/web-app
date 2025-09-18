import React, { useState } from "react";
import { IKImage } from "imagekitio-react";
import './index.css'

export default function CourseCreator({ data }) {
  const [endIdx, setEndIdx] = useState(1);
  console.log(data?.length);
  return (
    data?.length > 0 && (
      <>
        <h1 className="mt-[55px] mb-[30px]  text-lg font-bold md:text-2xl">
          Who built this course{" "}
        </h1>
        {data.slice(0, Math.min(endIdx, data.length)).map((item, index) => (
          <div
            className={`coursecreator-box-shadow border-[ #E3E3E3] mb-2 rounded-lg border-2 px-2 pb-2 ${
              item.is_featured ? `border-[3px] border-amber-500` : ""
            }`}
            
          >
            {!item?.is_company ? (
              <div>
                <div className="flex justify-between ">
                  <div className="mt-4 flex pb-4 md:w-2/3 md:px-6 ">
                    <div className=" mr-2">
                      <img
                        className="h-[78px] w-[78px] rounded-full "
                        src={item.creator_image.url}
                        width={78}
                        height={78}
                        alt="profile "
                      />
                    </div>
                    <div className="flex w-4/5 flex-col justify-center">
                      <h2 className="flex text-xl font-semibold ">
                        {item?.creator_name}
                        {item?.linkedin_url && (
                          <a
                            href={item?.linkedin_url}
                            target={"_blank"}
                            rel={"noreferrer"}
                          >
                            <img
                              className="ml-2 inline"
                              width={30}
                              height={30}

                              src="https://assets.learntube.ai/files/skill_page/in.png?ik-sdk-version=javascript-1.4.3&updatedAt=1661859587546"
                              alt="profile "
                            />
                          </a>
                        )}
                      </h2>
                      <h3 className="text-xl font-medium text-[#A5A5A5]">
                        {item.creator_company}
                      </h3>
                    </div>
                  </div>
                  {item?.is_featured && (
                    <span className="flex justify-end">
                      <img
                        className="ml-4 h-10 "
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={
                          "https://assets.learntube.ai/files/skill_page/medalimage.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1675344252277"
                        }
                        transformation={[
                          {
                            height: "110",
                            width: "110",
                          },
                        ]}
                      />
                    </span>
                  )}
                </div>
                <p className="text-sm">{item.creator_description}</p>
              </div>
            ) : (
              ""
            )}
            {item?.is_company ? (
              <div>
                <div className="flex justify-between ">
                  <div className="flex px-3 pb-6 pt-6 md:w-2/3 md:px-6 md:pt-6 md:pb-6 ">
                    <div className="mr-4  ">
                      <img
                        className="h-[78px] w-[78px] md:mt-2"
                        width={78}
                        height={78}
                        src={item?.company_details?.company_image.url}
                        alt="profile "
                      />
                    </div>
                    <div className="mt-4 flex w-4/5 flex-col justify-center">
                      <h2 className="text-[16px] font-semibold md:text-xl">
                        {item?.company_details?.company_name}
                        {item?.linkedin_url && (
                          <a
                            href={item?.linkedin_url}
                            target={"_blank"}
                            rel={"noreferrer"}
                          ></a>
                        )}
                      </h2>
                      <h3 className="text-xs font-medium text-[#A5A5A5] md:text-xl">
                        Official Course Partner
                      </h3>
                    </div>
                  </div>
                  {item?.is_featured && (
                    <span className="flex justify-end">
                      <img
                        className="ml-4 h-10 "
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={
                          "https://assets.learntube.ai/files/skill_page/medalimage.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1675344252277"
                        }
                        transformation={[
                          {
                            height: "110",
                            width: "110",
                          },
                        ]}
                      />
                    </span>
                  )}
                </div>
                <p className="text-sm">{item.creator_description}</p>
              </div>
            ) : (
              ""
            )}
          </div>
        ))}
        {data.length > 1 && (
          <button
            className=" mx-auto mt-1 rounded-3xl border-2 px-3 py-1 text-xs shadow-md md:text-base"
            onClick={() => {
              if (endIdx >= data.length) {
                setEndIdx(1);
              } else {
                setEndIdx((prevIdx) => Math.min(prevIdx + 1, data.length));
              }
            }}
          >
            {endIdx >= data.length
              ? data.length === 1
                ? ""
                : "- Hide"
              : "+1 more"}
          </button>
        )}
      </>
    )
  );
}