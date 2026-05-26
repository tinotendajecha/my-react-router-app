import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import '../app.css'
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Counter App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}



export default function CounterApp(){

  let [count, setCount] = useState(0)

  function increaseCount(){
    setCount(count + 1)
  }

  const decreaseCount = () => {
    setCount(count - 1)
  }

  function resetCount(){
    setCount(0)
  }

  return(
    <div className="parent-container">
      <h1 className="app-title">Counter App</h1>

      <div>
        <h1 className="count">{count}</h1>

        <div>
           < button className="button"
           onClick={increaseCount}
           >Increase</button>
          <button onClick={resetCount} className="button">Reset</button>
          <button onClick={decreaseCount} className="button" >Decrease</button>
        </div>
      </div>
    </div>
  )
}