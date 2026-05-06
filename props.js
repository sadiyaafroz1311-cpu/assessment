//Props are used to pass data from one component to another
//in React, typically from a parent component to a child component.

//Syntax:
function ComponentName(props) {
  return <h1>{props.propertyName}</h1>;
}

// Using the component
<ComponentName propertyName="value" />

//Example:
function User(props) {
  return <h2>User Name: {props.name}</h2>;
}

function App() {
  return (
    <div>
      <User name="Rahul" />
      <User name="Aman" />
    </div>
  );
}

export default App;