import { useState } from 'react';

function useCustomCounter(initialValue = 0) {
  const [counter, setCounter] = useState(initialValue);
  const increment = () => {
    setCounter(c => c + 1);
  };
  const decrement = () => {
    setCounter(c => c - 1);
  };
  return { counter, increment, decrement };
}

export default useCustomCounter;
