import { Fragment, useEffect, useState } from "react";
import { BRIDE, GROOM } from "./config";
import { startMusic, prepareMusic } from "./music";
import walkImg from "./assets/couple-walking.webp";

import ProgressBar from "./components/ProgressBar";
import GoldDust from "./components/GoldDust";
import FloatingFeather from "./components/FloatingFeather";
import Splash from "./components/Splash";
import PetalShower from "./components/PetalShower";
import HeroFx from "./components/HeroFx";
import Blessing from "./components/Blessing";
import DateToRemember from "./components/DateToRemember";
import Moments from "./components/Moments";
import Events from "./components/Events";
import Countdown from "./components/Countdown";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [showText, setShowText] = useState(false);

  // start loading the music right away so it can play the moment "Open Invitation" is tapped
  useEffect(() => {
    prepareMusic();
  }, []);

  // reveal the hero text after the intro animation
  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setShowText(true), 4700);
    return () => clearTimeout(t);
  }, [opened]);

  const handleOpen = () => {
    startMusic();
    setOpened(true);
  };

  return (
    <Fragment>
      <ProgressBar />
      <GoldDust />
      <FloatingFeather show={opened} />
      <Splash open={opened} onOpen={handleOpen} />
      <PetalShower run={opened ? 1 : 0} />

      <main className={"hero" + (opened ? " go" : "") + (showText ? " txt" : "")}>
        <div className="bgimg" role="img" aria-label="Palace garden with peacocks and roses" />
        <div className="vig" aria-hidden="true" />
        <HeroFx />
        <header className="top">
          <span>{"\u{1FAB7}"}</span>
          <b>Our Wedding</b>
        </header>
        <div className="stage">
          <i className="halo" />
          <i className="rays" />
          <i className="shade" />
          <img className="walk" src={walkImg} alt="The couple walking hand in hand" draggable={false} />
          <i className="fmist" />
        </div>
        <div className="copy">
          <div className="names rise">
            <span className="nw" style={{ animationDelay: "1s,3.4s" }}>{BRIDE}</span>
            <i>weds</i>
            <span className="nw" style={{ animationDelay: "1.9s,3.6s" }}>{GROOM}</span>
          </div>
          <div className="div fade" style={{ animationDelay: "2.7s" }}>{"\u{1FAB7}"}</div>
        </div>
        <div className="hint fade">{"\u2304"}</div>
      </main>

      <Blessing />
      <DateToRemember />
      <Moments />
      <Events />
      <Countdown />
    </Fragment>
  );
}
