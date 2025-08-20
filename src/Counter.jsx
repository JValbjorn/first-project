import { useState } from 'react';


export default function Counter() {
  const [count, setCount] = useState(0);

  function updateCount(){
    console.log("Update count");
    setCount(count + 1);
  }

  return (
    <>
    <p>Klik: {count}</p> 
    <button onClick={updateCount}>klik count</button>
    </>
  );
}