"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./salwa.module.css";

const nonsense = [
  "A deeply unnecessary button.",
  "Excellent. Absolutely nothing improved.",
  "The committee of chaos approves.",
  "Your application to be a silly goose is accepted.",
  "We have consulted the vibes. They are concerning.",
];

export function SalwaSociety() {
  const [paused, setPaused] = useState(false);
  const [clicks, setClicks] = useState(0);
  return (
    <div className={styles.page} data-paused={paused}>
      <div className={styles.topbar}>
        <span>★ UNOFFICIAL DEPARTMENT OF NONSENSE ★</span>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
        >
          {paused ? "Resume the nonsense ▶" : "Pause the nonsense Ⅱ"}
        </button>
      </div>
      <div className={styles.ticker} aria-hidden="true">
        <div>
          VERY IMPORTANT WEBSITE • ZERO SERIOUS BUSINESS • SALWA WAS HERE •
          GRAPHIC DESIGN IS OUR PASSION • VERY IMPORTANT WEBSITE • ZERO SERIOUS
          BUSINESS • SALWA WAS HERE • GRAPHIC DESIGN IS OUR PASSION •
        </div>
      </div>
      <section className={styles.hero} aria-labelledby="salwa-title">
        <div className={styles.sprinkles} aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 7) % 100}%`,
                animationDelay: `${-i * 0.7}s`,
                animationDuration: `${5 + (i % 4)}s`,
              }}
            >
              {["★", "✿", "♥", "✦"][i % 4]}
            </span>
          ))}
        </div>
        <p className={styles.stamp}>
          100% certified
          <br />
          ABSOLUTE CHAOS
        </p>
        <p className={styles.eyebrow}>
          welcome to the internet’s least sensible corner
        </p>
        <h1 id="salwa-title" aria-label="SALWA SOCIETY" className={styles.title}>
          <span>SALWA</span>
          <span>SOCIETY</span>
        </h1>
        <p className={styles.tagline}>
          Big vibes. Questionable typography.
          <br />
          No idea what’s going on.
        </p>
        <div className={styles.mascot} aria-hidden="true">
          <span>👁️</span>
          <span>👄</span>
          <span>👁️</span>
        </div>
        <p className={styles.mascotLabel}>
          ↑ our highly qualified legal adviser
        </p>
        <button
          className={styles.chaosButton}
          type="button"
          onClick={() => setClicks(clicks + 1)}
        >
          DO NOT PRESS THIS {clicks > 0 && `(${clicks})`}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p className={styles.status} role="status">
          {nonsense[clicks % nonsense.length]}
        </p>
        <span className={styles.sticker} aria-hidden="true">
          WOW!
          <br />a website
        </span>
      </section>
      <section
        className={styles.cards}
        aria-label="Extremely questionable society benefits"
      >
        {[
          {
            icon: "🪩",
            title: "Networking?",
            text: "We prefer awkward waving from across the room.",
          },
          {
            icon: "🪿",
            title: "Debating?",
            text: "Our opening argument is HONK. Our closing argument is also HONK.",
          },
          {
            icon: "🏆",
            title: "Excellence?",
            text: "We put the ‘extra’ in ‘extraordinarily unnecessary’.",
          },
        ].map((card, i) => (
          <article
            className={styles.card}
            key={card.title}
            style={{ animationDelay: `${-i}s` }}
          >
            <span className={styles.cardIcon} aria-hidden="true">
              {card.icon}
            </span>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </section>
      <div className={styles.bottom}>
        <p>Built with ✨ questionable judgement ✨</p>
        <Link href="/society">Take me back to the sensible website →</Link>
        <small>A joke page. Please do not cite this in court.</small>
      </div>
    </div>
  );
}
