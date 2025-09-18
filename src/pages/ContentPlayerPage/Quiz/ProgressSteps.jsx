import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { classNames } from '../../../utils/classNames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function ProgressSteps(props) {

  return (
    <nav className="flex items-center">
      <ol className="flex items-center md:mx-6">
        {props.quiz.map((step, idx) => (
          <li
            key={step.id}
            className={classNames(
              idx !== props.quiz.length - 1 ? 'pr-8 sm:pr-20' : '',
              'relative'
            )}
          >
            {props.questionAnswer?.[idx]?.isCorrect ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                
                >
                  <div className="h-0.5 w-full bg-[#1CCDA6]" />
                </div>
                <span
                //   href="#"
                  className="relative w-8 h-8 flex items-center justify-center bg-[#1CCDA6] rounded-full hover:bg-[#16a284]"
                >
                  <FontAwesomeIcon
                    icon={faCheck} 
                    className="text-white" 
                  />
                  <span className="sr-only">{step.id}</span>
                </span>
              </>
            ) : idx === props.currentIndex ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                >
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <span
                  className="relative w-8 h-8 flex items-center justify-center bg-gray-200 border-2 border-[#1CCDA6] rounded-full"
                >
                  {idx + 1}
                </span>
              </>
            ) : (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <span
                  className="group relative w-8 h-8 flex items-center justify-center bg-gray-200 border-2 border-gray-300 rounded-full hover:border-gray-400"
                >
                  {idx + 1}
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
