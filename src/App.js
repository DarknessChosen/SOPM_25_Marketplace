import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import oniLogo from "./logo_onimask.png";

// Jocuri existente
import GuessAdcGame from "./games/guess_adc/guess_adc";
import GuessArtistsGame from "./games/guess_artists/guess_artists";

// ⭐ Jocul tău adăugat
import FlappyGame from "./games/flappy/flappy";

export default function App() {
  return (
    <div className="gh-shell">
      <Routes>
        {/* Pagina de home */}
        <Route path="/" element={<Home />} />

        {/* Jocuri */}
        <Route path="/games/guess_adc" element={<GuessAdcGame />} />
        <Route path="/games/guess_artists" element={<GuessArtistsGame />} />

        {/* ⭐ Ruta pentru jocul tău */}
        <Route path="/games/flappy" element={<FlappyGame />} />

        {/* 404 */}
        <Route
          path="*"
          element={<div className="gh-notfound">Page not found</div>}
        />
      </Routes>

      <footer className="gh-footer">
        <div className="gh-footer-inner">
          © {new Date().getFullYear()} GameHub • Cyber Oni Arcade
        </div>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <main className="gh-home">
      <section className="gh-hero">
        <img src={oniLogo} alt="GameHub Oni Logo" className="gh-logo" />
        <div className="gh-hero-text">
          <h1 className="gh-title">GameHub</h1>
          <p className="gh-subtitle">• Made by the Cyber-ninjas of UniTBv •</p>
        </div>
      </section>

      <section className="gh-games">
        <h2 className="gh-section-title">Choose your game</h2>
        <div className="gh-grid">
          <Link className="gh-card" to="/games/guess_adc">
            <div className="gh-card-tag">Available</div>
            <div className="gh-card-thumb gh-card-thumb--adc" />
            <h3 className="gh-card-title">Guess The ADC</h3>
            <p className="gh-card-desc">
              Like LoLdle, but only for bot lane enjoyers.
            </p>
          </Link>

          <Link className="gh-card" to="/games/guess_artists">
            <div className="gh-card-tag">Available</div>
            <div className="gh-card-thumb gh-card-thumb--artists" />
            <h3 className="gh-card-title">Guess The Artists</h3>
            <p className="gh-card-desc">
              See how educated you are in the ways of music
            </p>
          </Link>

          {/* ⭐ Card adăugat pentru jocul Flappy */}
          <Link className="gh-card" to="/games/flappy">
            <div className="gh-card-tag">Available</div>
            <div className="gh-card-thumb gh-card-thumb--y" />
            <h3 className="gh-card-title">Flappy</h3>
            <p className="gh-card-desc">Try not to rage quit.</p>
          </Link>
        </div>
      </section>
    </main>
  );
}
