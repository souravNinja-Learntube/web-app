import React, { useState, useEffect } from 'react';
import { getAllFlashCards } from '../../redux/actions/flashCards';
import { useDispatch } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAngleLeft,
  faAngleRight,
} from '@fortawesome/free-solid-svg-icons';

const FlashCards = () => {
  const [flashCards, setFlashCards] = useState([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [currentCardSlide, setCurrentCardSlide] = useState('side1');
  const dispatch = useDispatch();

  const handleCardChange = () => {
    if (currentCard !== flashCards.length - 1) {
      if (currentCardSlide === 'side2') {
        setCurrentCard(currentCard + 1);
      }
      if (currentCardSlide === 'side1') {
        setCurrentCardSlide('side2');
      } else {
        setCurrentCardSlide('side1');
      }
    } else {
      setCurrentCard(0);
      setCurrentCardSlide('side1');
    }
  };

  const handlePrevChange = () => {
    if (currentCard !== 0) {
      setCurrentCard(currentCard - 1);
      setCurrentCardSlide('side1');
    }
    else { 
      setCurrentCard(flashCards.length - 1);
      
    }
  };

  const handleNextChange = () => {
    if (currentCard !== flashCards.length - 1) {
      setCurrentCard(currentCard + 1);
      setCurrentCardSlide('side1');
    }
    else {
      setCurrentCard(0);
    }
  };

  useEffect(() => {
    dispatch(
      getAllFlashCards(null, (res) => {
        console.log(res.flashcards);
        setFlashCards(res.flashcards);
      })
    );
  }, []);
  return (
    <div className="flex align-middle justify-center ">
      <FontAwesomeIcon
        icon={faAngleLeft}
        size="4x"
        className="my-auto ml-auto cursor-pointer hover:scale-125 duration-300 ease-out"
        onClick={handlePrevChange}
      />
      <div
        className="cursor-pointer mx-5 shadow-2xl w-96 h-96 border-2 rounded-xl flex flex-col justify-center bg-amber-200 "
        onClick={handleCardChange}
      >
        
        <div className="text-center text-3xl font-semibold">
          {Boolean(flashCards.length) &&
            flashCards[currentCard][currentCardSlide]}
        </div>
      </div>
      <FontAwesomeIcon
        icon={faAngleRight}
        size="4x"
        className="my-auto mr-auto cursor-pointer hover:scale-125 duration-300 ease-out"
        onClick={handleNextChange}
      />
    </div>
  );
};

export default FlashCards;
