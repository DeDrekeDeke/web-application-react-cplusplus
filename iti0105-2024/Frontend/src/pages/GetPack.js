import React, { useState } from "react";
import './GetPack.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";

const GetPack = () => {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState(""); // State for feedback message

  const submitCode = () => {
    if (code) {
      setMessage(`You successfully entered the code: ${code}`);
      setCode(""); // Clear the input after submission
    } else {
      setMessage("Please enter a code.");
    }
  };

  return (
    <>
      <NavBar />

      <div className="gradient-bg">
        <div className="main-content">
          <div className="get-pack-text">
            <div className="promo-text-row">
              <span className="promo-text-green large-text">GET A</span>
              <span className="promo-text-yellow largest-text">FREE</span>
              <span className="promo-text-green inline-text">PACK</span>
            </div>
          </div>

          <div className="pack-image">
            <img src="path-to-your-image/pack-placeholder.png" alt="Pack Image" />
          </div>
        </div>

        <div className="code-input-container">
          <p>Enter code below:</p>
          <input
            type="text"
            placeholder="Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={submitCode}>Submit</button>
          <p className="note">NB! Code for a pack will be found at your classes.</p>
          {message && <p className="feedback">{message}</p>}
        </div>
      </div>
    </>
  );
};

export default GetPack;
