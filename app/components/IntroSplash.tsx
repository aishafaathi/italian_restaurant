"use client";

import { useState, type MouseEvent } from "react";

export function IntroSplash() {
  const [dismissed, setDismissed] = useState(false);
  const [removed, setRemoved] = useState(false);

  if (removed) {
    return null;
  }

  function handleEnter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.body.classList.add("page-exit");
    setDismissed(true);
    document.getElementById("siteContent")?.classList.add("is-ready");

    window.setTimeout(() => {
      setRemoved(true);
      document.body.classList.remove("page-exit");
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 800);
  }

  return (
    <main className={`intro-page${dismissed ? " is-dismissed" : ""}`}>
      <div className="intro-background" />
      <div className="intro-overlay" />

      <header className="intro-header">
        <a href="#home" className="intro-logo" aria-label="Casa Italia">
          <span className="logo-word">CASA</span>
          <span className="logo-word">ITALIA</span>
          <span className="logo-dot">.</span>
        </a>

        <p className="header-caption">EST. WITH AMORE</p>
      </header>

      <section className="intro-content">
        <p className="intro-tagline">BENVENUTI · WELCOME TO OUR TABLE</p>

        <div className="gold-line" />

        <h1>
          The art of
          <br />
          <em>Italian living.</em>
        </h1>

        <p className="intro-description">
          Where authentic flavours, timeless traditions and beautiful moments
          come together.
        </p>

        <a href="#home" className="enter-button" onClick={handleEnter}>
          <span>DISCOVER CASA ITALIA</span>
          <span className="arrow">↗</span>
        </a>

        <p className="intro-bottom-text">
          AUTHENTIC ITALIAN DINING · MADE WITH AMORE
        </p>
      </section>

      <footer className="intro-footer">
        <span>ITALIAN SOUL</span>
        <span>EST. 2026</span>
        <span>TIMELESS TASTE</span>
      </footer>
    </main>
  );
}
