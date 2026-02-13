import React, { useEffect } from "react";
import Hearts from "./Hearts";
import "./loveletter.css";
// import music from "./love.mp3"; // optional music

export default function LoveLetter() {
  // Optional music
  // useEffect(() => {
  //   const audio = new Audio(music);
  //   audio.loop = true;
  //   audio.play().catch(() => {});
  // }, []);

  return (
    <div className="container">
      <Hearts />

      <div className="letter">
        <h1>To My Love ❤️</h1>
        <p>
         Hey babee ❤️
Today I want to celebrate us and especially you my love...Even through the misunderstandings😔we found our way back to each other.To be honest I really do miss you and I miss the special moments we shared, I still feel the love that brought us together, and I want you to know how much I cherish you.Thank you for your love  and the patience, care, and warmth you show me every day 🌹.I also celebrate the little love that keeps shining between us ✨,Babee like Kinoti said:I won't change my love for you will forever stay the same,nikiwa kando yako ama miles away always babe we will have each other.I loved you from the start and I'll continue loving you. Thank you for being my heart, my comfort, and my safe place 💖.HAPPY VALENTINE'S DAY MY LOVE.I LOVE YOU.
        </p>

        <div className="gallery">
          <img src="/pic2.jpeg" alt="Our special memory" />
        </div>

        <p className="signature">
          Forever yours,<br />
          Measy 💕
        </p>
      </div>
    </div>
  );
}
