import React from "react";

const Switch = ({ isToggle, setIsToggle }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className={
          isToggle === false
            ? "mt-4 mr-2 ml-2 font-bold text-amber-500 text-sm md:text-md"
            : "mt-4 mr-2 ml-2 bg-gradient-to-r from-neutral-400 to-amber-200 bg-clip-text font-bold text-transparent text-sm md:text-md"
        }
      >
        ANNUAL
      </div>
      <label
        for="check"
        className={
          isToggle === false
            ? "display:inline-block relative mt-4 h-7 w-12 md:h-8 md:w-14 cursor-pointer rounded-full border-2 border-[#F59E0B] bg-white"
            : "display:inline-block relative mt-4 h-7 w-12 md:h-8 md:w-14 cursor-pointer rounded-full border-2 border-[#F5E09A] bg-white"
        }
      >
        <input
          type="checkbox"
          id="check"
          className="peer sr-only"
          onClick={(event) => setIsToggle(!isToggle)}
        />
        <span
          className={!isToggle ? "absolute top-1  left-1 h-4 w-4 md:h-5  md:w-5 cursor-pointer rounded-full transition-all duration-500" : "absolute top-1 h-4 w-4 md:h-5  md:w-5 cursor-pointer rounded-full transition-all duration-500 left-7 bg-rose-600"}
          style={
            isToggle === false
              ? {
                  background:
                    "linear-gradient(180deg, #F59E0B 0%, #FFCE31 100%)",
                }
              : {
                  background:
                    "linear-gradient(92.85deg, #928A7E 0%, #F5E09A 108.95%)",
                }
          }
        ></span>
      </label>
      <div
        className={
          isToggle === false
            ? "mt-4 mr-2 ml-2 font-bold text-amber-500 text-sm md:text-md"
            : "mt-4 mr-2 ml-2 bg-gradient-to-r from-neutral-400  to-amber-200 bg-clip-text font-bold text-transparent text-sm md:text-md"
        }
      >
        MONTHLY
      </div>
    </div>
  );
};

export default Switch;
