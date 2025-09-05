import { useState, useEffect } from 'react';
export default function QuestionTimer({time, timeoutFn, mode}){
    const[remainingTime, setReamaingTime]=useState(time);

    useEffect(()=>{
        const timeout = setTimeout(timeoutFn, time);
        return ()=>{
            clearTimeout(timeout);
        }
    }
    ,[timeoutFn, time]);
    
    useEffect(()=>{
        const interval = setInterval(()=>{
        setReamaingTime((prevsTime) => prevsTime-100);
    }, 100);

    return ()=>{
        clearInterval(interval);
    }
    },[]);
    


    return <progress id="question-time" max={time} value={remainingTime} className={mode} />
}