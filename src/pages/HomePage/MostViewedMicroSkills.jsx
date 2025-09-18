import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMostViewedMicroSkills } from "../../redux/actions/skills";
import Spinner from "../../components/Spinner";
import Slider from "react-slick";
import MicroSkillCard from '../MSkillsPage/MicroSkillCard';
import {
  addMSkillToWishlist,
  deleteMSkillFromWishlist,
  getAllMSkillWishlist,
  getAllEnrolledMSkills,
} from '../../redux/actions/skills.js';
import sliderCSS from './slider.css'

const MostViewedMicroSkills = () => {
  const sliderRef = useRef()
  const [slideIndex, setSlideIndex] = useState(0)
  const [updateCount, setUpdateCount] = useState(0)

  const settings = {
    dots: false,
    slidesToShow: 4,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "linear",
    afterChange: () => setUpdateCount(updateCount + 1),
    beforeChange: (current, next) => setSlideIndex(next),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.2,
          infinite: false,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  const dispatch = useDispatch();
  const user_token = useSelector((store) => store?.authentication?.user_token);
  const user_id = useSelector((store) => store?.profileDetails?.id);

  const [mostViewedMicroSkills, setMostViewedMicroSkills] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [enrollMSkills, setEnrollMSkills] = useState([]);

  useEffect(() => {
    dispatch(
      getMostViewedMicroSkills((successObj) => {
        setMostViewedMicroSkills(successObj);
      })
    );
    if (user_id)
      dispatch(
        getAllMSkillWishlist(user_id, (data) => {
          setWishlist(data.map((item) => item.mskill_slug));
        })
      );
    if (user_token) {
      dispatch(
        getAllEnrolledMSkills(user_id, (res) => {
          setEnrollMSkills(res);
        })
      );
    }
  }, []);

  const handleWishlist = (user_id, mskill_slug) => {
    dispatch(
      addMSkillToWishlist(user_id, mskill_slug, (res) => {
        // console.log('res', wishlist);
        setWishlist([...wishlist, mskill_slug]);
      })
    );
  };

  const removeFromWishlist = (user_id, mskill_slug) => {
    dispatch(
      deleteMSkillFromWishlist(user_id, mskill_slug, (res) => {
        // console.log('reddds', wishlist);
        const tempWishlist = [...wishlist];
        setWishlist(tempWishlist.filter((item) => item !== mskill_slug));
      })
    );
  };

  return (
    <>
      {mostViewedMicroSkills && mostViewedMicroSkills.length > 4 && (
        <>
          <h1 className="font-bold text-lg md:text-2xl mx-1 mt-9 md:mt-20">
            Most Viewed Micro Skills
          </h1>
          {
            <div className="my-1 md:my-3 w-full bg-neutral-100 relative">
              {mostViewedMicroSkills ? (
                <>
                  <Slider ref={sliderRef} {...settings}>
                    {mostViewedMicroSkills &&
                      mostViewedMicroSkills.slice(0, 20).map((skill, idx) => (
                        <div key={idx}>
                          <MicroSkillCard
                            key={skill.mskill_slug}
                            mSkill={skill.mskill_data}
                            user_id={user_id}
                            user_token={user_token}
                            wishlist={wishlist}
                            handleWishlist={handleWishlist}
                            removeFromWishlist={removeFromWishlist}
                            enrollMSkills={enrollMSkills}
                            setEnrollMSkills={setEnrollMSkills}
                            isHomepage={true}
                          />
                        </div>
                      ))}
                  </Slider>
                  {mostViewedMicroSkills?.length > 4 && <input
                    className={sliderCSS.input}
                    type="range"
                    min={0}
                    max={20}
                    value={slideIndex}
                    onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                  />}
                  {/* {mostViewedMicroSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / 20) + 5}%` }}></div>} */}
                </>
              ) : (
                <div className="flex justify-center">
                  <Spinner />
                </div>
              )}
            </div>
          }
        </>
      )}
    </>
  );
};

export default MostViewedMicroSkills;
