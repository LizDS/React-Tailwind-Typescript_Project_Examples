const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {

const [otp, setOpt] = useState(null); 
const [time, setTime] = useState(0);
const intervalRef = useRef(null);

const generateOpt = () => {
  const newOpt = Math.floor(100000 + Math.random() *900000);
  setOpt(newOpt);
  setTime(5);
};



useEffect(() => {
  if (time > 0) {
    intervalRef.current = setInterval(() =>{
      setTime(prev => prev -1);
    }, 1000);
  }

  if(time === 0 && otp !== null){
    clearInterval(intervalRef.current);
  }

  return () => clearInterval(intervalRef.current);


}, [time]);



  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {otp? otp: "Click 'Generate OTP' to get a code"}
      </h2>
      
      <p id="otp-timer" aria-live="polite">
        {time > 0
        ? `Expires in: ${time} seconds`
        : otp
        ? `OTP expired. Click the button to generate a new OTP.`
        : ""
        }
      </p>

      <button 
        id="generate-otp-button"
        onClick={generateOpt}
        disabled={time>0}
      >
        Generate OTP
      </button>

    </div>
    )
};

