import { useState,useEffect } from 'react'

const colors = {
    red:'bg-red-500 animate-pulse',
    yellow:'bg-yellow-500 animate-pulse',
    green:'bg-green-500 animate-pulse'
}

type TrafficLightColor = 'red' | 'yellow' | 'green'

export const TrafficLightWithEffect = () => {
  const [light] = useState<TrafficLightColor>('red');
  const [count, setCount] = useState(5)

  useEffect(() => {
    const interval = setTimeout(() => {
        setCount(prevState => prevState + 1);
    },1000)

    return () => { clearInterval(interval) }
  },[count])
      return (
          <div className="min-h-screen bg-gradient from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
          <div className="flex flex-col items-center space-y-8">
              <h1 className='text-white text-3xl font-thin'>
                Semaforo con useEffect
              </h1>
              <h2 className='text-white text-xl'>
                {count}
              </h2>
              <div className={`w-32 h-32 ${light === 'red' ? colors[light] : 'bg-gray-500'}  rounded-full`}></div>
              <div className={`w-32 h-32 ${light === 'yellow' ? colors[light] : 'bg-gray-500'}  rounded-full`}></div>
              <div className={`w-32 h-32 ${light === 'green' ? colors[light] : 'bg-gray-500'}  rounded-full`}></div>
          </div>
          </div>
      );
}
