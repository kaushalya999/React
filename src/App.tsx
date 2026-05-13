import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

//Parent component
function App() {
  //functional component
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>This is my first React App</h1>
      <p>Feel Free to build something awesome</p>

      <h2>Vehicles</h2>
      <Vehicle
        title="Toyota Corolla"
        description="Toyota corolla is the most sold vehicle in the world"
      />
      <Vehicle
        title="Toyota Landcruiser"
        description="Toyota Landcruiser is reliable 4x4"
      />
    </div>
  );
}

//Types defining for the props of the child component
interface VehicleTypes {
  title: String;
  description: String;
}

//Child component
function Vehicle(props: VehicleTypes) {
  return (
    <div>
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}

export default App;
