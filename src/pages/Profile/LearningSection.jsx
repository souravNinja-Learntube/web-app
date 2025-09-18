import { useEffect, useState, } from 'react';
import { faX } from '@fortawesome/free-solid-svg-icons';
import 'react-circular-progressbar/dist/styles.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import { getUserLearnings } from '../../redux/actions/profileDetails';
import { deleteFromWishlist } from '../../redux/actions/skills';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function LearningSection() {
  const [learnings, setLearnings] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);

  const items = ['In Progress', 'Wishlist', 'Completed'];
  const panels = ['pursuing_skills', 'wishlist_skills', 'archived_skills'];

  useEffect(() => {
    setIsLoading(true)
    dispatch(
      getUserLearnings(user_id, (successObj) => {
        setLearnings(successObj);
        setIsLoading(false)
      })
    );
  }, [user_id]);

  const removeFromWishlist = (skill_slug) => {
    dispatch(
      deleteFromWishlist(user_id, skill_slug, (res) => {
        dispatch(
          getUserLearnings(user_id, (res) => {
            setLearnings(res);
          })
        );
      })
    );
  };

  return (
    <>
      <div className="w-full flex flex-col justify-start items-start rounded shadow-lg p-4 md:w-11/12">
        <h2 className="font-bold text-xl mb-4 text-slate-400 md:text-2xl md:self-center">
          My Learnings
        </h2>
        <div className="w-full md:w-full md:px-8">
          <Tab.Group>
            <Tab.List className="flex p-0.5 space-x-3 md:space-x-7 cursor-pointer">
              {items.map((item) => (
                <Tab
                  key={item}
                  className={({ selected }) =>
                    classNames(
                      'py-2.5 px-1 text-sm md:text-md leading-5 font-semibold text-black',
                      selected
                        ? 'text-teal-600 border-b-2 border-teal-600 md:decoration-4 decoration-2 underline-offset-8 font-bold'
                        : 'text-black md:hover:text-teal-600'
                    )
                  }
                >
                  {item}
                </Tab>
              ))}
            </Tab.List>
            <Tab.Panels className="mt-2">
              {panels.map((panel) => (
                <Tab.Panel className={classNames('w-full')}>
                  {learnings && learnings[panel].length > 0 ?
                    <div className='grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4'>
                      {
                        learnings[panel].map((item) => (
                          <Link
                            to={`../../${item.course_slug}/${item.skill_slug}`}
                            className="flex flex-col justify-between items-center bg-slate-100 p-2 rounded cursor-pointer"
                          >
                            <div className="w-full h-full relative">
                              <img
                                src={item.skill_thumbnail}
                                alt="thumbnail"
                                width={'100%'} height={100}
                                className="w-full h-3/5 object-cover"
                              />
                              {panel === panels[1] && (
                                <FontAwesomeIcon
                                  icon={faX}
                                  className="absolute -top-1 -right-1 bg-slate-100 rounded-full p-2"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    removeFromWishlist(item.skill_slug);
                                  }}
                                />
                              )}

                              <div className="w-full h-2/5 flex justify-between items-center">
                                <p className=" font-semibold text-supertiny sm:text-xs md:text-sm">
                                  {item['skill-name']}
                                </p>
                                {panel !== panels[1] && (
                                  <div className="w-8 h-8 md:w-12 md:h-12">
                                    <CircularProgressbar
                                      value={item.progress}
                                      text={`${item.progress}%`}
                                      strokeWidth={9}
                                      styles={buildStyles({
                                        textSize: '30px',
                                        pathTransitionDuration: 0.5,
                                        // Colors
                                        pathColor: `#68DF5B`,
                                        textColor: '#000',
                                        trailColor: '#fff',
                                      })}
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))
                      }
                    </div>
                    :
                    <p className='w-full flex justify-center my-4 text-2xl font-bold text-slate-200'>
                      {isLoading ? 'Loading...' : 'No Skills Found'}
                    </p>
                  }
                </Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </>
  );
}
