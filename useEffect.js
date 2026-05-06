//useEffect is a React Hook that is used to perform side effects in functional components.
//Side effects include operations like data fetching, updating the DOM, setting up timers, 
//or running code after the component renders.
//Syntax:
useEffect(() => {
  // side effect code
}, [dependencies]);

//Example:
import { useEffect, useState } from "react";

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component rendered or count changed:", count);
  }, [count]);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Example;