import { useState } from "react";
import "./App.css";

import mudeer from "./images/mudeer.jpeg";

function App() {
  const [count, setCount] = useState(0);

  const name = "Mudeer Khan";
  const profession = "MERN Stack Developer";
  const bio =
    " My name is Mudeer Khan and I belong to Darra Adam khel. My goal is a become to MERN Stack developer.";

  // Task 3: Skills List Display Karna

  const skills = ["HTML", "CSS", "JavaScript", "React"];

  function displayName() {
    return skills;
  }

  return (
    <>
      <div className="cards">
        <div className="card">
          <img className="mudeerLogo" src={mudeer} alt="" />
          <h1>{name}</h1>
          <h3> {profession} </h3>
          <p>{bio}</p>
          <h1>Skills</h1>

          {/* Task 3: Skills List Display Karna */}

          <ul>
            {skills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
          <button className="contactBtn">
            <a href="https://www.linkedin.com/in/mudeer-khan-ab97003a6/?skipRedirect=true">
              Contact Me
            </a>
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
