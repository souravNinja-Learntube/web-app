import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretRight } from '@fortawesome/free-solid-svg-icons';
import Spinner from '../Spinner'
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import { useSelector } from 'react-redux';

const MegaMenu = ({ skills, courseHoverId }) => {
    const email = useSelector(store => store?.profileDetails?.email)
  const user_token = useSelector((store) => store?.authentication?.user_token);

    const handleMegaMenuClick = (e) => {
        Mixpanel.track(Constants.Mixpanel.MEGA_MENU_CLICK, {
            distinct_id: email
        });
    }

    return (
      <div
        onClick={handleMegaMenuClick}
        className="absolute bg-blue-100 w-full p-2 pb-10"
      >
        {skills[courseHoverId] ? (
          <div className="grid grid-cols-4 gap-2 items-stretch justify-stretch lg:mx-6">
            {skills?.[courseHoverId]
              ?.filter((item, i) => (i < 8 ? true : false))
              .map((skill_item, idx) => (
                <div
                  key={idx}
                  className="font-semibold truncate text-supertiny lg:text-sm text-teal-500 mr-1 border-2 border-teal-500 p-2 h-full bg-white"
                >
                  <Link
                    to={`../${courseHoverId}/${skill_item?.skill_slug}`}
                    key={skill_item?.skill_slug}
                    className="h-full"
                  >
                    <div className="mb-2">
                      <span className="underline hover:text-teal-700">
                        {skill_item['skill-name']}
                      </span>
                      <FontAwesomeIcon
                        className="ml-0.5 lg:ml-1"
                        icon={faCaretRight}
                      />
                    </div>
                  </Link>
                  <div className="pl-2 text-gray-700 truncate text-supertiny lg:text-xs flex flex-col gap-1 mr-1">
                    {skill_item?.all_mskills?.map((item) => (
                      <Link
                        to={`../${courseHoverId}/${skill_item?.skill_slug}/${
                          item?.mskill_slug
                        }/${item?.first_lesson[0]?.id}${
                          !user_token ? '/new_user':''
                        }`}
                        key={item['mSkill-name']}
                      >
                        <span className="hover:text-gray-400 underline">
                          {item['mSkill-name']}
                        </span>
                      </Link>
                    ))}
                    {skill_item?.all_mskills.length > 4 && (
                      <Link
                        to={`../${courseHoverId}/${skill_item?.skill_slug}`}
                      >
                        <span className="text-teal-500 hover:text-teal-700 float-right mr-1 underline">
                          View All Micro-skills
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            {skills &&
              skills[courseHoverId] &&
              skills[courseHoverId].length > 7 && (
                <Link to={`../${courseHoverId}`}>
                  <span className="text-xs lg:text-md absolute bottom-2 left-1/2 -translate-x-1/2 text-teal-500 hover:text-teal-700 font-semibold bg-white p-2 rounded">
                    View All Skills
                  </span>
                </Link>
              )}
          </div>
        ) : (
          <Spinner />
        )}
      </div>
    );
}

export default MegaMenu