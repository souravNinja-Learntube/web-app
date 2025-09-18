import { IKImage } from "imagekitio-react";
import React, { useEffect, useState } from "react";

const PriceTag1 = ({ activePlanProducts , activeChildProduct , setActiveChildProduct}) => {


  useEffect(() => {
    if (activePlanProducts?.length > 1) {
      let newArray = activePlanProducts?.filter(
        (product) => product?.is_best_value === true
      );
      setActiveChildProduct((prev) => newArray?.[0]);
    } else if (activePlanProducts?.length === 1) {
      setActiveChildProduct(activePlanProducts?.[0]);
    } else {
      setActiveChildProduct([]);
    }
  }, [activePlanProducts]);

  console.log('this is active' , activeChildProduct)
  return (
    <div className="mt-5 md:mt-12 w-full text-sm md:w-2/3">
      {activePlanProducts?.length > 1 && (
        <div className="mb-4 flex w-full items-center justify-around rounded-xl  bg-gray-200 py-1">
          {activePlanProducts?.map((product, idx) => (
            <div
              className={`mr-1 ml-1 flex w-full cursor-pointer items-center justify-center whitespace-nowrap ${
                product?.products_id === activeChildProduct?.products_id
                  ? "bg-white text-black"
                  : "bg-gray-200 opacity-[26%]"
              } rounded-xl bg-white px-2 py-2`}
              onClick={(e) => setActiveChildProduct(product)}
            >
              <div>{product?.product_tab_heading}</div>
              {product?.is_best_value && (
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src="https://assets.learntube.ai/files/PRICING/Best_Value_1.svg?updatedAt=1681542670952"
                  transformation={[
                    {
                      height: "150",
                      width: "150",
                    },
                  ]}
                  className="ml-1 h-5 w-5"
                />
              )}
            </div>
          ))}
        </div>
      )}
      {activeChildProduct?.cost_details && (
        <div className="flex w-full flex-col md:mt-4 items-center justify-center ">
          <div className="font-medium text-sm md:text-[20px]">Upgrade now at</div>
          <div
            className={` mb-1 mt-0 flex flex-col items-center justify-center text-4xl font-bold`}
          >
            <div className="flex flex-row md:mt-2">
              <h1 className="ml-1 text-[36px]">
                ₹{activeChildProduct?.cost_details?.final_cost_monthly}
              </h1>
              <h4 className="self-end text-lg md:text-[24px] font-medium">/Month</h4>
            </div>
            <div className="flex  leading-tight text-red-500 ">
              <h1 className="text-[14px] md:text-[24px]  font-medium line-through ">
                ₹{activeChildProduct?.cost_details?.original_cost_monthly}
                
              </h1>
              <h4 className="text-[14px] md:text-[16px] font-medium line-through md:pt-2 ">
                /Month
              </h4>
              
            </div>
          </div>
          <div className="text-[14px] md:text-[20px]  mt-4 leading-tight font-medium">
            Pay Upfront: <span className="font-semibold">₹{activeChildProduct?.cost_details?.final_cost_total}</span><span className="line-through text-[#EF4444] ml-1">₹{activeChildProduct?.cost_details?.original_cost_monthly * activeChildProduct?.cost_details?.plan_months
}</span> total
            (for {activeChildProduct?.product_tab_heading}){" "}
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceTag1;
