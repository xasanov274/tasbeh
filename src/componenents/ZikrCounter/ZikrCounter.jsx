import React, { useState, useEffect } from "react";
import "./ZikrCounter.css";
import volume from "/public/volume.wav";

const ZikrCounter = () => {
  const [count, setCount] = useState(1);
  const [all, setAll] = useState(0);
  const [sound, setSound] = useState(false);

  setInterval(() => {
    let hour = new Date().getHours();
    let minut = new Date().getMinutes();
    document.querySelector(".time").textContent = `${
      hour > 10 ? hour : "0" + hour
    }:${minut > 10 ? minut : "0" + minut}`;
  }, 1000);

  function clicker() {
    if (sound) {
      document.querySelector("audio").play();
    }
    setAll(all + 1);
    setCount(count + 1);
  }

  function restart() {
    setAll(0);
    setCount(0);
  }

  useEffect(() => {
    if (count === 100) {
      setCount(0);
    }
  }, [count]);

  return (
    <div className="zikr-container">
      <header className="zikr-header">
        <span className="time">17:47</span>
        <span className="title">Zikrlar sanog'i</span>
        <div className="icons">
          <i id="res" onClick={restart} class="fa-solid fa-rotate-right"></i>
          <i id="volume"
            onClick={() => setSound(!sound)}
            className={
              sound ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark"
            }
          ></i>
        </div>
      </header>

      <main className="zikr-main">
        <div className="progress-circle">
          <div className="progress-text">{count}/99</div>
        </div>
        <div className="total">Jami: {all}</div>
        <audio style={{ display: "none" }} controls src={volume}></audio>
        <button id="click" className="zikr-button" onClick={clicker}>
          {count}
        </button>
        <h1 className="h11">
          {count > 0 && count < 34
            ? "ٱلْـحَمْدُ لِلّٰهِ"
            : count > 33 && count < 67
            ? "سُبْحَانَ ٱللّٰهِ"
            : count > 66 && count < 100
            ? "ٱللّٰهُ أَكْبَرُ"
            : "ٱلْـحَمْدُ لِلّٰهِ"}
        </h1>
      </main>
    </div>
  );
};

export default ZikrCounter;
