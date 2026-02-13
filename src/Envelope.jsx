import React from "react";
import "./loveletter.css";

export default function Envelope({ onOpen }) {
  return (
    <div className="envelope-container">
      <div className="envelope">
        {/* Flap */}
        <div className="flap">
          <span className="heart">❤️</span>
        </div>

        {/* Envelope body */}
        <div className="body"></div>

        {/* Click Button */}
        <button className="click-button" onClick={onOpen}>
          Open Letter 💌
        </button>
      </div>
    </div>
  );
}
