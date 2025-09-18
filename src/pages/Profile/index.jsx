import ProfileHeading from "./ProfileHeading";
import ProfileSidebar from "./ProfileSidebar";
import CertifcateSection from './CertifcateSection';
import LearningSection from './LearningSection';
import ReferralSection from "./ReferralSection";
import { Routes, Route, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './profileStyle.css';
import UserCoinsAnalytics from "./UserCoinsAnalytics";
import { useEffect } from "react";
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import DynamicMeta from '../../components/DynamicMeta';
import ZohoSalesIQ from "../../components/ZohoSalesIQ";
import GoogleOneTapLogin from "../../components/GoogleOneTap";
import PersonalizeSection from "./PersonalizeSection";

export default function ProfilePage() {
  const email = useSelector(store => store?.profileDetails?.email)
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const location = useLocation();

  useEffect(() => {
    Mixpanel.track(Constants.Mixpanel.PROFILE_PAGE_VISIT, {
      distinct_id: email
    })
  }, [])
  
  return (
    <>
     {user_id && <ZohoSalesIQ/>}
     {!user_id && <GoogleOneTapLogin/>}
      <DynamicMeta
        title={
          'Checkout Your Profile Here LearnTube Learners'
        }
        description="Track your progress, view certificates, update your profile, and keep growing with LearnTube. Your central hub for career advancement."
      />
      <div className="w-full h-full flex flex-col justify-center items-center md:flex-row">
        <div className="w-full md:w-1/4 md:h-screen flex flex-col justify-start items-center">
          <ProfileSidebar />
        </div>
        { <div className="w-full md:w-3/4 md:h-screen p-2 flex flex-col justify-start items-center overflow-y-auto">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <ProfileHeading />
                  {/* <ProfileActivity /> */}
                </>
              }
            />
            <Route path="/certificates" element={<CertifcateSection />} />
            <Route path="/user-analytics" element={<UserCoinsAnalytics />} />
            <Route path="/personalize" element={<PersonalizeSection/>}/>
            <Route path="/learnings" element={<LearningSection />} />
            <Route path="/referrals" element={<ReferralSection />} />
          </Routes>
        </div>}
        {/* <div className="w-full md:w-3/4 md:h-screen flex flex-col justify-start items-center overflow-y-auto">
          <Routes>
            <Route path="/personalize" element={<PersonalizeSection/>}/>
          </Routes>
        </div> */}
      </div>
    </>
  );
}
