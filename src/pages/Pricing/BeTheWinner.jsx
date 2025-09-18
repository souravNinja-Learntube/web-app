import React from "react";
import PlanInformation1 from "./PricingAnnual/PlanInformation1.jsx";
import { useEffect } from "react";

const BeTheWinner = ({
  activeCard,
  activeChildProduct,
  setActiveChildProduct,
  activeChildButton,
  setActiveChildButton,
  bookingProduct,
  razorpayHandler,
  setDowngradeModal,
  setIsCheckModal,
  proPlusData
}
) => {
 

  console.log('BeWinner' , activeCard);
  return (
    <div className="w-full md:w-7/12 flex flex-col justify-center items-center mt-10">
       <h1 className=" w-full bg-[#C2F0FF] py-2 text-center px-4 text-[20px] md:text-[32px] font-semibold text-[#086788]">
        Don't Risk Your Future! Upgrade Your Career With {activeCard?.plan_name}
      </h1>
      <div className="w-full self-center flex flex-col justify-center items-center px-2 md:px-0">
        <PlanInformation1
          activeCard={activeCard}
          activeChildProduct={activeChildProduct}
          setActiveChildProduct={setActiveChildProduct}
          activeChildButton={activeChildButton}
          setActiveChildButton={setActiveChildButton}
          bookingProduct={bookingProduct}
          razorpayHandler={razorpayHandler}
          setDowngradeModal={setDowngradeModal}
          setIsCheckModal={setIsCheckModal}
          proPlusData={proPlusData}
        />
      </div>
    </div>
  );
};

export default BeTheWinner;
