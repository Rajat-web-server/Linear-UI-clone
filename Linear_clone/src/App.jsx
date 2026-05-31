import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return <>
    <h2 className="bg-amber-700 font-bold">Hello World</h2>
  </>;
}

export default App;
