import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-Header">
        <h1>Welcome to My React App!</h1>
        <p>
          Name: Roan Justine B. Baluyut <br />
          Email: roanbaluyut10.2gmail.com <br />
          Other Personal Information: <br />
          <a href="https://github.com/roanbaluyut/baluyut-webprog.git">
            GitHub Repository
          </a>
        </p>
      </header>
    </div>
  );
}

export default App;
