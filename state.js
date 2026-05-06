//State is a built-in object in React that is used to store and manage data within 
//a component. It can change over time and when it changes, the component re-renders.

//Syntax:
const [stateName, setStateName] = useState(initialValue);

//Example:
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;