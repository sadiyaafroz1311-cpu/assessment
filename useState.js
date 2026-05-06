//useState is a React Hook that allows functional components to create and manage state.When the
//state value changes, React automatically re-renders the component to show the
//updated data on the screen.
//Syntax:
const [state, setState] = useState(initialValue);

//Example:
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default Counter;