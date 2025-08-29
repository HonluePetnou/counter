import { useEffect, useState } from 'react'

export default function Stopwatch() {
  const [count, setCount] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Fonction pour formater le temps en mm:ss avec typage
  const formatTime = (totalSeconds: number): string => {
    const minutes: number = Math.floor(totalSeconds / 60);
    const seconds: number = totalSeconds % 60;
    
    // Format à 2 chiffres avec leading zero
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const reset = (): void => {
    setCount(0);
    setIsRunning(false);
  }    

  const toggleRun = (): void => {
    setIsRunning(prev => !prev); 
  };

  useEffect(() => {
    let timer: number;
    
    if(isRunning){
      timer = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);


  return (
    <div className='flex flex-col w-1/2 h-1/2 items-center justify-center bg-indigo-100 shadow-3xl'>
      <span className='text-4xl pb-5 font-mono'>
        {formatTime(count)}
      </span>
      <div className='flex w-1/4 justify-between gap-2'>
        <button
          onClick={toggleRun}
          className={`${isRunning ? "bg-red-400" : "bg-green-400"} p-2 text-white w-1/2`}
        >
          {isRunning ? "Stop" : "Start"}
        </button>
        
        <button
          onClick={reset}
          className='p-2 bg-blue-400 text-white w-1/2'
        >
          Reset
        </button>
        
        <button
          onClick={() => setIsRunning(false)}
          className='p-2 bg-gray-400 text-white w-1/2'
        >
          Pause
        </button>
      </div>
    </div>
  )
}