"use client";

import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";

export default function WelcomePage() {
  const router = useRouter();
  const [exiting, setExiting] = useState(false);

  function handleEnter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setExiting(true);
    window.setTimeout(() => {
      router.push("/dining");
    }, 650);
  }

  return (
    <main
      id="top"
      className={`relative min-h-screen flex flex-col justify-between overflow-hidden bg-espresso-deep text-cream-ivory transition-opacity duration-page-exit ${
        exiting ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center animate-bg-zoom"
        style={{
          backgroundImage: 'url("/images/dining/image_2.png")',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(25,20,15,0.92), rgba(25,20,15,0.68), rgba(25,20,15,0.38))",
        }}
      />

      <header className="relative z-10 px-6 md:px-16 py-9 flex items-center justify-between">
        <a
          href="#top"
          className="inline-flex items-baseline font-headline text-headline-md text-cream-ivory tracking-wider md:tracking-widest whitespace-nowrap shrink-0 transition-colors duration-button-hover hover:text-gold-soft active:text-gold-rose focus:outline-2 focus:outline-offset-4 focus:outline-cream-ivory"
        >
          <span>CASA</span>
          <span className="ml-2">ITALIA</span>
          <span className="text-gold-rose">.</span>
        </a>

        <p className="font-label text-label-sm uppercase text-cream-ivory/75">
          EST. WITH AMORE
        </p>
      </header>

      <section className="relative z-10 px-6 md:px-16 max-w-3xl">
        <p className="animate-entrance font-label text-label-sm uppercase text-gold-soft mb-5">
          BENVENUTI · WELCOME TO OUR TABLE
        </p>

        <div className="animate-entrance entrance-delay-1 w-16 h-px bg-gold-rose mb-8" />

        <h1 className="animate-entrance entrance-delay-2 font-display text-display-lg-mobile md:text-display-lg text-cream-ivory mb-6">
          The art of
          <br />
          <em className="italic text-gold-soft">Italian living.</em>
        </h1>

        <p className="animate-entrance entrance-delay-3 font-body text-body-lg text-cream-ivory/85 max-w-xl mb-10">
          Where authentic flavours, timeless traditions and beautiful moments
          come together.
        </p>

        <a
          href="/dining"
          id="enterButton"
          onClick={handleEnter}
          className="animate-entrance entrance-delay-4 group mt-2 inline-flex items-center gap-8 px-6 py-4 border border-cream-ivory/70 bg-transparent text-cream-ivory rounded-none font-label text-label-md uppercase transition-colors duration-button-hover hover:bg-cream-ivory hover:text-espresso-deep hover:border-cream-ivory active:bg-gold-soft active:border-gold-soft active:text-espresso-deep focus:outline-2 focus:outline-offset-4 focus:outline-cream-ivory"
        >
          <span>DISCOVER CASA ITALIA</span>
          <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>

        <p className="mt-10 font-label text-label-sm uppercase text-cream-ivory/60">
          AUTHENTIC ITALIAN DINING · MADE WITH AMORE
        </p>
      </section>

      <footer className="relative z-10 px-6 md:px-16 py-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream-ivory/15 font-label text-label-sm uppercase text-cream-ivory/65">
        <span>ITALIAN SOUL</span>
        <span>EST. 2026</span>
        <span>TIMELESS TASTE</span>
      </footer>
    </main>
  );
}
