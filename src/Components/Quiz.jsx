import { useCallback, useState } from "react";
import QUESTIONS from '../questions.js';
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";
export default function Quiz(){
    const [userAnswers, setUserAnswer] = useState([]);
    const ActiveQuestionIndex = userAnswers.length;

    const handleAnswerClick = useCallback(
        function handleAnswerClick(answer){ 
        setUserAnswer((prevAnswers)=>{
            return [...prevAnswers,answer];
        });

       
    },[]);

    const handleSkipAnswer = useCallback(()=>handleAnswerClick(null),[handleAnswerClick])

    const quizIsComplete = ActiveQuestionIndex===QUESTIONS.length;

    if(quizIsComplete){
        return <Summary userAnswers={userAnswers} />
    }

    

    return(
    <div id="quiz">
        <Question 
        key={ActiveQuestionIndex}
        index={ActiveQuestionIndex}
        onSelectAnswer={handleAnswerClick} 
        onSkip={handleSkipAnswer}/>
    </div>
    );
}