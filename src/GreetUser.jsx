import React, { useEffect, useState } from 'react'

const GreetUser = () => {

    const [time, setTime] = useState(0);

    useEffect(() => {
        const time = setInterval(() => {
            setTime(time => time+1)
        },1000)
        return () => {
            clearInterval(time);
        }
    },[]);

  return (
    <>
    <div>
        <div style={{display:"flex",justifyContent:"center"}}>
        <h1>Welcome to Vikash's Website!</h1>
        </div>
        <br />
        <div className="timer-box" style={{border:"2px solid black"}}>
        <p>Seconds passed since the page load:</p>
        <span>{time}</span>
        </div>
    </div>
    </>
  )
}

export default GreetUser