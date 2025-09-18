import React from "react";
import { IKImage } from "imagekitio-react";
import { nextSubscription, getDayDecor } from "../../../utils/subscription";

const ProductMonthlyModal = ({
  cardDatas,
  cardAnnualDatas,
  userPlan,
  isModalEnabled,
  setIsModalEnabled,
  proPlusData,
  bookingProduct

}) => {
  const months = [
    "Jan",
    "Feb",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];
  const validity =
  Math.floor(
    (userPlan?.current_subscription_expires_at -
      userPlan?.current_subscription_started_at) /
    (1000 * 60 * 60 * 24 * 30));
  const getPrice = ()=>{
    if(validity  < 2)
    return 0;
    else if(validity >=2 && validity<=4)
    return 1;
    else
    return 2;
  }
  const getActiveAnnualPlan = ()=>{
    if(userPlan?.user_role === 2)
    return 0
    else if(userPlan?.user_role ===4)
    return 1
    else if(userPlan?.user_role === 6)
    return 2
  }
  const product_name = ()=>{
    if(userPlan?.user_role === 2)
    return 'LearnTube Pro';
    else if(userPlan?.user_role===3)
    return 'LearnTube Pro+';
    else if(userPlan?.user_role ===4)
    return 'LearnTubeX';
    else if(userPlan?.user_role === 6)
    return 'LearnTube Max';
    else
    return 'LearnTube Max Trial';
  }
  return (
    <div
      className="relative z-10"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
      onClick={(event) => setIsModalEnabled(!isModalEnabled)}
    >
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 "></div>

      <div className=" fixed inset-0 z-[99999]  flex items-center justify-center ">
        <div className="flex w-11/12   transform flex-col overflow-hidden rounded-2xl bg-white text-left  shadow-xl  md:my-8 md:w-2/5 lg:w-1/3 xl:w-1/5">
          {userPlan?.user_role === 1 ? (
            <>
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/PRICING/img25.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1659942530309"
                }
                transformation={[
                  {
                    height: "160",
                    width: "160",
                  },
                ]}
                className="mt-3 h-32 "
              />
              <div className="mt-5 ml-7 md:ml-5">
                <h4 className="text-xs  text-stone-500 ">Current Plan</h4>
                <h1 className="mt-1 text-sm font-medium text-black">
                  LearnTube Free
                </h1>
              </div>
              <div className="mt-4 ml-7 md:ml-5">
                <h4 className="text-xs  text-stone-500">Billing Amount</h4>
                <h1 className="mt-1 text-sm font-medium text-black">Free</h1>
              </div>
              <div className="mt-4 ml-7 md:ml-5">
                <h4 className="text-xs text-stone-500">Upcoming Plans</h4>
                <h1 className="mt-1 text-sm font-medium text-black">
                  No Plans Purchased
                </h1>
              </div>
              <div className="mt-4 ml-7 mb-2 md:ml-5 md:mb-4">
                <h4 className="mt-2  text-xs text-stone-500 ">
                  Included Features in the Plan
                </h4>
                {}
                <h1 className="mt-2 text-sm font-medium text-black">
                  Access to 1000+ Micro Skills
                </h1>
                <h1 className="mt-2 text-sm font-medium text-black">
                  Certifications using Coins
                </h1>
                <h1 className="mt-2 text-sm font-medium text-black">
                  Limited Community Access
                </h1>
                <h1 className="mt-2 text-sm font-medium text-black">
                  WhatsApp Bot 7 Day Trial
                </h1>
              </div>
            </>
          ) : (
            <>
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/PRICING/img26.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1659947704047"
                }
                transformation={[
                  {
                    height: "160",
                    width: "160",
                  },
                ]}
                className="mt-3 h-32 "
              />
              <div className="mt-5 ml-7 md:ml-5">
                <h4 className="text-xs  text-stone-500">Current Plan</h4>
                <h1 className="mt-1 text-sm text-black">
                  {product_name()}
                </h1>
              </div>
              <div className="mt-4 ml-7 md:ml-5">
                <h4 className="text-xs  text-stone-500">Billing Amount</h4>
                <h1 className="mt-1 text-sm text-black">
                  ₹
                  {
                    validity > 4 ?( userPlan?.user_role ===3 ? proPlusData?.cost  : cardAnnualDatas[getActiveAnnualPlan()]?.cost) :  (userPlan?.user_role===7 ? '0' : userPlan?.user_role ===6 ? bookingProduct?.cost : cardDatas[getPrice()]?.cost)
                  }
                </h1>
              </div>
              <div className="mt-4 ml-7 md:ml-5">
                <h4 className="text-xs  text-stone-500">
                  Subscription Ends on
                </h4>
                <h1 className="mt-1 text-sm text-black">
                  {new Date(
                    userPlan?.current_subscription_expires_at
                  ).getDate() +
                    getDayDecor(
                      new Date(
                        userPlan?.current_subscription_expires_at
                      ).getDate()
                    ) +
                    " " +
                    months[
                      new Date(
                        userPlan?.current_subscription_expires_at
                      ).getMonth()
                    ] +
                    " " +
                    new Date(
                      userPlan?.current_subscription_expires_at
                    ).getFullYear()}
                </h1>
              </div>
              <div className="mt-4 ml-7 md:ml-5">
                <h4 className="text-xs text-stone-500">Upcoming Plans</h4>
                <h1 className="mt-1 text-sm text-black">
                  {nextSubscription(
                    userPlan?.subscriptions,
                    userPlan?.current_subscription_id
                  ) === -1
                    ? "No Upcoming Plans"
                    : nextSubscription(
                        userPlan?.subscriptions,
                        userPlan?.current_subscription_id
                      )}
                </h1>
              </div>
              <div className="mt-4 ml-7 mb-2 md:ml-5 md:mb-4">
                <h4 className="mt-2  text-xs text-stone-500">
                  Included Features in the Plan
                </h4>
                {
                  validity >4 ?  (userPlan?.user_role ===3 ? proPlusData?.pp_product_pointers?.map((data)=><h4 className="mt-1 text-sm text-black">{data!=='`' && data}</h4>) : cardAnnualDatas[getActiveAnnualPlan()]?.pp_product_pointers?.map((data)=><h4 className="mt-1 text-sm text-black">
                  {data!=='`' && data}
                </h4>)) :
                cardDatas[getPrice()]?.pp_product_pointers?.map((data)=><h4 className="mt-1 text-sm text-black">
                {data!=='`' && data}
              </h4>)
                }
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductMonthlyModal;
