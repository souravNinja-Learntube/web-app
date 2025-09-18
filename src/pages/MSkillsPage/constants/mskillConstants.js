export const HEADER_SETTINGS = {
  dots: false,
  focusOnSelect: true,
  slidesToShow: 11,
  rows: 1,
  speed: 300,
  cssEase: 'linear',
  arrows: true,
  infinite: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 8,
        swipeToSlide: true,
        arrows: false,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 5,
        swipeToSlide: true,
        arrows: false,
      },
    },
  ],
};

export const SETTINGS = {
  dots: false,
  slidesToShow: 4,
  rows: 2,
  speed: 300,
  cssEase: 'linear',
  infinite: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        swipeToSlide: true,
        arrows: false,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        swipeToSlide: true,
        arrows: false,
      },
    },
  ],
};

export const CARD_SETTINGS = {
  dots: false,
  slidesToShow: 4,
  rows: 1,
  speed: 300,
  cssEase: 'linear',
  infinite: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        arrows: true,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        swipeToSlide: true,
        arrows: true,
      },
    },
  ],
};
