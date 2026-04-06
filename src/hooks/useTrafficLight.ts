/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

type TrafficLightColor = 'red' | 'yellow' | 'green'

const colors = {
    red:'bg-red-500 animate-pulse',
    yellow:'bg-yellow-500 animate-pulse',
    green:'bg-green-500 animate-pulse'
}

export const useTrafficLight = () => {
      const [light, setlight] = useState<TrafficLightColor>('red');
      const [count, setCount] = useState(5)
    
      useEffect(() => {
        if (count === 10) return;
        const interval = setTimeout(() => {
            setCount(prevState => prevState + 1);
        },1000)
    
        return () => { clearInterval(interval) }
      },[count])
    
      useEffect(()=>{
        if (count === 10) {
            setCount(5);
            if (light === 'red') {
                setlight('green')
                return;
            }
            if (light === 'yellow') {
                setlight('red')
                return;
            }
            if (light === 'green') {
                setlight('yellow')
                return;
            }
            return;
        }
      },[count,light])
  return {
    count,
    light,
    colors
  }
}
