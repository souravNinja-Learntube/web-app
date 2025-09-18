import { IKImage } from "imagekitio-react";
import React from "react";
import { useSelector } from "react-redux";
import Spinner from "../../components/Spinner";

const LoadingScreen = () => {
  const user_name = useSelector((store) => store?.profileDetails?.name);
  return (
    <div className="mt-32 md:mt-20 w-full flex flex-col px-2 justify-center items-center overflow-y-auto">
        <Spinner  className={'text-xs'}/>
        <div className="text-sm md:text-lg font-medium -mt-2">Loading your screen, {user_name?.split(" ")?.[0]}. </div>
        <div className="text-center text-lg md:text-xl font-medium mt-6">Complete 1st quiz today to unlock premium features for free!</div>
        <div className="flex justify-center md:text-lg items-center mt-5 text-sm font-medium">
            <div>It won’t take more than</div>
            <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={"https://assets.learntube.ai/files/Landing-page-v3/Group_7370.svg?updatedAt=1679387228669"}
                transformation={[{
                    "height": "110",
                    "width": "110",
                }]}
                className="ml-2"
            />
        </div>
    </div>
  );
};

export default LoadingScreen;
