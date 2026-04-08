
import { useState, useEffect, useRef } from "react";

// ─── TRACKS DATA ────────────────────────────────────────────────────────────
const TRACKS = [
  { id: 1, title: "Butter", artist: "BTS", album: "Butter", genre: "K-POP", duration: 164, color: "#FFD700", src: "/songs/butter.mp3" },
  { id: 2, title: "Dynamite", artist: "BTS", album: "BE", genre: "K-POP", duration: 199, color: "#FF6B35", src: "/songs/dynamite.mp3" },
  { id: 3, title: "Boy With Luv", artist: "BTS", album: "Map of the Soul", genre: "K-POP", duration: 229, color: "#FF85A1", src: "/songs/boywithluv.mp3" },
  { id: 4, title: "Pink Venom", artist: "BLACKPINK", album: "Born Pink", genre: "K-POP", duration: 175, color: "#FF69B4", src: "/songs/pinkvenom.mp3" },
  { id: 5, title: "Shut Down", artist: "BLACKPINK", album: "Born Pink", genre: "K-POP", duration: 164, color: "#C084FC", src: "/songs/shutdown.mp3" },
  { id: 6, title: "Tum Hi Ho", artist: "Arijit Singh", album: "Aashiqui 2", genre: "BOLLYWOOD", duration: 262, color: "#00D4AA", src: "/songs/tumhiho.mp3" },
  { id: 7, title: "Channa Mereya", artist: "Arijit Singh", album: "Ae Dil Hai Mushkil", genre: "BOLLYWOOD", duration: 295, color: "#4ECDC4", src: "/songs/channamereya.mp3" },
  { id: 8, title: "Hua Hain Aaj Pehli Baar", artist: "Armaan Malik", album: "Sanam Re", genre: "BOLLYWOOD", duration: 245, color: "#FB7185", src: "/songs/huahaiaaj.mp3" },
  { id: 9, title: "Main Hoon Hero Tera", artist: "Armaan Malik", album: "Hero", genre: "BOLLYWOOD", duration: 238, color: "#F59E0B", src: "/songs/mainhoon.mp3" },
  { id: 10, title: "SoundHelix Demo 1", artist: "BeatBox Studio", album: "Demo", genre: "LO-FI", duration: 180, color: "#6EE7B7", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 11, title: "SoundHelix Demo 2", artist: "BeatBox Studio", album: "Demo", genre: "SYNTH", duration: 210, color: "#93C5FD", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 12, title: "SoundHelix Demo 3", artist: "BeatBox Studio", album: "Demo", genre: "ELECTRO", duration: 195, color: "#FCA5A5", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id: 13, title: "Isha Mubarak", artist: "Atif Aslam", album: "Tere Naal Love Ho Gaya", genre: "BOLLYWOOD", duration: 298, color: "#FF69B4", src: "/songs/ishamubarak.mp3" },
  { id: 14, title: "Khuda Bhi", artist: "Mohit Chauhan", album: "Sonali Cable", genre: "BOLLYWOOD", duration: 312, color: "#00D4AA", src: "/songs/khudabhi.mp3" },
  { id: 15, title: "Bol Do Na Zara", artist: "Armaan Malik", album: "Azhar", genre: "BOLLYWOOD", duration: 265, color: "#C084FC", src: "/songs/boldona.mp3" },
  { id: 16, title: "Teri Jhuki Nazar", artist: "Shafqat Amanat Ali", album: "Murder 3", genre: "BOLLYWOOD", duration: 280, color: "#F59E0B", src: "/songs/terijhukinazar.mp3" },
  { id: 17, title: "Ishqe Di Lat", artist: "Ankit Tiwari, Tulsi Kumar", album: "Junooniyat", genre: "BOLLYWOOD", duration: 325, color: "#10B981", src: "/songs/ishqedilat.mp3" },
];

const PLAYLISTS = [
  { id: 1, name: "K-POP Hits", desc: "Best of BTS & BLACKPINK", color: "#FF69B4", tracks: [1, 2, 3, 4, 5] },
  { id: 2, name: "Bollywood Love", desc: "Arijit & Armaan's finest", color: "#00D4AA", tracks: [6, 7, 8, 9, 13, 14, 15,16,17] },
  { id: 3, name: "Chill Vibes", desc: "Lo-fi & synth beats", color: "#93C5FD", tracks: [10, 11, 12] },
  { id: 4, name: "My Favourites", desc: "Your liked songs", color: "#FFD700", tracks: [1, 4, 6, 10] },
];

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

// ─── STYLES ─────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: rgb(4, 10, 18);
    --sidebar: #0f1d20;
    --surface: #18181C;
    --surface2: #222228;
    --border: #2A2A32;
    --text: #F0EFF5;
    --muted: #5A5A6E;
    --accent: #A78BFA;
    --accent2: #7C3AED;
    --glow: rgba(167,139,250,0.2);
    --player-h: 88px;
    --sidebar-w: 240px;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Plus Jakarta Sans', sans-serif;
    height: 100vh;
    overflow: hidden;
  }

  /* ── LAYOUT ── */
  .layout {
    display: grid;
    grid-template-columns: var(--sidebar-w) 1fr;
    grid-template-rows: 1fr var(--player-h);
    height: 100vh;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    background: var(--sidebar);
    border-right: 1px solid var(--border);
    grid-row: 1 / 3;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .sidebar-brand {
    padding: 24px 20px 20px;
    border-bottom: 1px solid var(--border);
  }

  .brand-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.8rem;
    letter-spacing: 3px;
    color: var(--text);
  }
  .brand-logo span { color: var(--accent); }

  .sidebar-nav {
    padding: 16px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    transition: all 0.15s;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }

  .nav-item:hover { background: var(--surface); color: var(--text); }
  .nav-item.active { background: var(--surface2); color: var(--accent); }
  .nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }

  .sidebar-section {
    padding: 0 12px;
    margin-top: 8px;
    flex: 1;
    overflow-y: auto;
  }

  .sidebar-section::-webkit-scrollbar { width: 4px; }
  .sidebar-section::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  .section-label {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
    text-transform: uppercase;
    padding: 12px 12px 8px;
  }

  .playlist-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s;
  }

  .playlist-item:hover { background: var(--surface); }
  .playlist-item.active { background: var(--surface2); }

  .playlist-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .playlist-name {
    font-size: 12px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .playlist-item.active .playlist-name { color: var(--text); }

  /* ── MAIN CONTENT ── */
  .main {
    overflow-y: auto;
    background: var(--bg);
    position: relative;
  }

  .main::-webkit-scrollbar { width: 6px; }
  .main::-webkit-scrollbar-thumb { background: var(--border); border-radius: 6px; }

  /* top bar */
  .topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    background: rgba(10,10,12,0.85);
    backdrop-filter: blur(12px);
    padding: 16px 28px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .page-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.5rem;
    letter-spacing: 2px;
    color: var(--text);
  }

  .search-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 8px 16px;
    flex: 1;
    max-width: 360px;
    transition: border-color 0.2s;
  }

  .search-bar:focus-within { border-color: var(--accent); }
  .search-bar svg { width: 16px; height: 16px; color: var(--muted); flex-shrink: 0; }

  .search-input {
    background: none;
    border: none;
    outline: none;
    color: var(--text);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px;
    flex: 1;
  }

  .search-input::placeholder { color: var(--muted); }

  /* page content */
  .page-content { padding: 28px; }

  /* ── HOME PAGE ── */
  .hero {
    background: linear-gradient(135deg, var(--surface2) 0%, #1a1025 100%);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 36px;
    margin-bottom: 32px;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 240px; height: 240px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%);
  }

  .hero-sub {
    font-size: 11px;
    letter-spacing: 3px;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 10px;
  }

  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 5vw, 3.5rem);
    letter-spacing: 2px;
    line-height: 1;
    margin-bottom: 12px;
  }

  .hero-desc { font-size: 13px; color: var(--muted); max-width: 400px; line-height: 1.6; }

  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.3rem;
    letter-spacing: 2px;
    margin-bottom: 16px;
    color: var(--text);
  }

  /* cards grid */
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
    margin-bottom: 36px;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 16px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .card:hover { transform: translateY(-3px); border-color: var(--accent); background: var(--surface2); }

  .card-art {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 10px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    letter-spacing: 2px;
    position: relative;
    overflow: hidden;
  }

  .card-art::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.2);
  }

  .card-name { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
  .card-sub { font-size: 11px; color: var(--muted); }

  .play-overlay {
    position: absolute;
    bottom: 8px; right: 8px;
    width: 36px; height: 36px;
    border-radius: 50%;
    background: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transform: translateY(4px);
    transition: all 0.2s;
    z-index: 2;
  }

  .card:hover .play-overlay { opacity: 1; transform: translateY(0); }
  .play-overlay svg { width: 16px; height: 16px; color: #fff; }

  /* genre pills */
  .genre-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 32px;
  }

  .genre-pill {
    padding: 8px 18px;
    border-radius: 100px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    cursor: pointer;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    transition: all 0.15s;
  }

  .genre-pill:hover, .genre-pill.active {
    background: var(--accent2);
    color: #fff;
    border-color: var(--accent);
  }

  /* ── TRACK TABLE ── */
  .track-table { width: 100%; border-collapse: collapse; }

  .track-table th {
    text-align: left;
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
    text-transform: uppercase;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border);
    font-weight: 500;
  }

  .track-row {
    cursor: pointer;
    border-radius: 8px;
    transition: background 0.15s;
  }

  .track-row:hover td { background: var(--surface); }
  .track-row.active td { background: var(--surface2); }

  .track-row td {
    padding: 10px 12px;
    font-size: 13px;
    vertical-align: middle;
    border-radius: 0;
  }

  .track-row td:first-child { border-radius: 8px 0 0 8px; }
  .track-row td:last-child { border-radius: 0 8px 8px 0; }

  .track-num-cell { color: var(--muted); font-size: 12px; width: 40px; text-align: center; }
  .track-title-cell { font-weight: 500; }
  .track-artist-cell { color: var(--muted); font-size: 12px; }
  .track-genre-cell { }
  .track-dur-cell { color: var(--muted); font-size: 12px; text-align: right; }

  .genre-badge {
    font-size: 9px;
    letter-spacing: 1.5px;
    padding: 3px 8px;
    border-radius: 100px;
    font-weight: 600;
  }

  .mini-eq {
    display: flex;
    align-items: center;
    gap: 2px;
    height: 14px;
  }

  .eq-bar {
    width: 2px;
    border-radius: 2px;
    background: var(--accent);
    animation: eqWave 0.6s ease-in-out infinite;
  }

  .eq-bar:nth-child(1) { height: 5px; animation-delay: 0s; }
  .eq-bar:nth-child(2) { height: 10px; animation-delay: 0.15s; }
  .eq-bar:nth-child(3) { height: 7px; animation-delay: 0.3s; }
  .eq-bar:nth-child(4) { height: 12px; animation-delay: 0.1s; }

  @keyframes eqWave {
    0%, 100% { transform: scaleY(0.4); }
    50% { transform: scaleY(1); }
  }

  /* ── SEARCH PAGE ── */
  .search-hero {
    text-align: center;
    padding: 48px 20px 32px;
  }

  .search-hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 3rem;
    letter-spacing: 3px;
    margin-bottom: 8px;
  }

  .search-hero-sub { font-size: 13px; color: var(--muted); }

  .big-search {
    display: flex;
    align-items: center;
    gap: 14px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 16px 20px;
    margin-bottom: 32px;
    transition: border-color 0.2s;
  }

  .big-search:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--glow); }
  .big-search svg { width: 22px; height: 22px; color: var(--muted); }

  .big-search-input {
    background: none;
    border: none;
    outline: none;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 18px;
    color: var(--text);
    flex: 1;
  }

  .big-search-input::placeholder { color: var(--muted); }

  .no-results {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
    font-size: 13px;
  }

  /* ── PLAYLIST PAGE ── */
  .playlist-hero {
    display: flex;
    align-items: flex-end;
    gap: 24px;
    padding: 36px 28px 28px;
    background: linear-gradient(180deg, var(--surface2) 0%, var(--bg) 100%);
    border-bottom: 1px solid var(--border);
    margin-bottom: 0;
  }

  .playlist-art {
    width: 140px;
    height: 140px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 3rem;
    flex-shrink: 0;
  }

  .playlist-info { flex: 1; }
  .playlist-label { font-size: 10px; letter-spacing: 3px; color: var(--muted); text-transform: uppercase; margin-bottom: 8px; }
  .playlist-big-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(1.8rem, 4vw, 3rem); letter-spacing: 2px; margin-bottom: 6px; }
  .playlist-big-desc { font-size: 13px; color: var(--muted); }

  .playlist-actions {
    padding: 20px 28px;
    display: flex;
    align-items: center;
    gap: 16px;
    border-bottom: 1px solid var(--border);
  }

  .play-all-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--accent);
    color: #fff;
    border: none;
    padding: 10px 24px;
    border-radius: 100px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .play-all-btn:hover { background: var(--accent2); transform: scale(1.02); }
  .play-all-btn svg { width: 16px; height: 16px; }

  /* ── BOTTOM PLAYER ── */
  .player-bar {
    background: var(--sidebar);
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 24px;
    height: var(--player-h);
    grid-column: 2;
  }

  .player-track { display: flex; align-items: center; gap: 14px; min-width: 200px; flex: 1; }

  .player-vinyl {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: conic-gradient(#1a1612 0deg, #252018 60deg, #1a1612 120deg, #252018 180deg, #1a1612 240deg, #252018 300deg, #1a1612 360deg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    position: relative;
  }

  .player-vinyl.spin { animation: spin 3s linear infinite; }

  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .vinyl-center {
    width: 14px; height: 14px;
    border-radius: 50%;
    position: absolute;
  }

  .player-info { flex: 1; min-width: 0; }
  .player-title { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .player-artist { font-size: 11px; color: var(--muted); }

  .player-controls { display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 2; }

  .ctrl-btns { display: flex; align-items: center; gap: 16px; }

  .ctrl-btn {
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
    padding: 4px;
    border-radius: 50%;
  }

  .ctrl-btn:hover { color: var(--text); transform: scale(1.1); }
  .ctrl-btn svg { width: 18px; height: 18px; }

  .play-pause-btn {
    width: 40px; height: 40px;
    border-radius: 50%;
    background: var(--accent);
    border: none;
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }

  .play-pause-btn:hover { background: var(--accent2); transform: scale(1.05); }
  .play-pause-btn svg { width: 18px; height: 18px; }

  .progress-row { display: flex; align-items: center; gap: 10px; width: 100%; max-width: 420px; }

  .time-label { font-size: 10px; color: var(--muted); flex-shrink: 0; width: 32px; }
  .time-label.right { text-align: right; }

  .prog-track {
    flex: 1;
    height: 3px;
    background: var(--border);
    border-radius: 3px;
    cursor: pointer;
    position: relative;
  }

  .prog-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.3s linear;
  }

  .prog-track:hover .prog-fill::after {
    content: '';
    position: absolute;
    right: -4px; top: 50%;
    transform: translateY(-50%);
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--text);
  }

  .player-volume { display: flex; align-items: center; gap: 8px; flex: 1; justify-content: flex-end; min-width: 140px; }
  .vol-icon { color: var(--muted); }
  .vol-icon svg { width: 16px; height: 16px; }

  .vol-input {
    -webkit-appearance: none;
    appearance: none;
    height: 3px;
    border-radius: 3px;
    background: var(--border);
    outline: none;
    cursor: pointer;
    width: 80px;
  }

  .vol-input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: var(--accent);
    cursor: pointer;
  }

  /* no track */
  .no-track { color: var(--muted); font-size: 13px; }

  @media (max-width: 768px) {
    :root { --sidebar-w: 60px; }
    .nav-item span, .brand-logo, .sidebar-section { display: none; }
    .nav-item { justify-content: center; }
    .player-track { min-width: unset; }
    .player-volume { display: none; }
  }
`;

// ─── ICONS ──────────────────────────────────────────────────────────────────
const Icon = {
  home: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>,
  search: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>,
  library: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>,
  playlist: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>,
  prev: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>,
  next: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zm2.5-6 5.5 4V8l-5.5 4zM16 6h2v12h-2z"/></svg>,
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>,
  pause: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>,
  vol: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>,
  playCircle: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>,
};

// ─── PAGES ──────────────────────────────────────────────────────────────────

function HomePage({ onPlay, currentTrack, isPlaying, onPlaylist }) {
  return (
    <div className="page-content">
      <div className="hero">
        <div className="hero-sub">🎵 Welcome Back</div>
        <div className="hero-title">What are you<br/>listening to today?</div>
        <div className="hero-desc">Discover your favourite K-POP, Bollywood, and Lo-Fi tracks — all in one place.</div>
      </div>

      <div className="section-title">Your Playlists</div>
      <div className="cards-grid">
        {PLAYLISTS.map(pl => (
          <div key={pl.id} className="card" onClick={() => onPlaylist(pl)}>
            <div className="card-art" style={{ background: `linear-gradient(135deg, ${pl.color}33, ${pl.color}88)`, color: pl.color }}>
              ♪
              <div className="play-overlay">{Icon.playCircle}</div>
            </div>
            <div className="card-name">{pl.name}</div>
            <div className="card-sub">{pl.desc}</div>
          </div>
        ))}
      </div>

      <div className="section-title">Recently Added</div>
      <table className="track-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Artist</th>
            <th>Genre</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {TRACKS.slice(0, 6).map((t, i) => (
            <TrackRow key={t.id} track={t} index={i + 1} currentTrack={currentTrack} isPlaying={isPlaying} onPlay={onPlay} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SearchPage({ onPlay, currentTrack, isPlaying }) {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const genres = ["All", "K-POP", "BOLLYWOOD", "LO-FI", "SYNTH", "ELECTRO"];

  const results = TRACKS.filter(t => {
    const matchGenre = activeGenre === "All" || t.genre === activeGenre;
    const matchQuery = !query || t.title.toLowerCase().includes(query.toLowerCase()) || t.artist.toLowerCase().includes(query.toLowerCase());
    return matchGenre && matchQuery;
  });

  return (
    <div className="page-content">
      <div className="search-hero">
        <div className="search-hero-title">SEARCH</div>
        <div className="search-hero-sub">Find your next favourite track</div>
      </div>

      <div className="big-search">
        {Icon.search}
        <input
          className="big-search-input"
          placeholder="Search songs, artists..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
      </div>

      <div className="genre-row">
        {genres.map(g => (
          <button key={g} className={`genre-pill${activeGenre === g ? " active" : ""}`} onClick={() => setActiveGenre(g)}>{g}</button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="no-results">No tracks found for "{query}"</div>
      ) : (
        <table className="track-table">
          <thead>
            <tr><th>#</th><th>Title</th><th>Artist</th><th>Genre</th><th>Time</th></tr>
          </thead>
          <tbody>
            {results.map((t, i) => (
              <TrackRow key={t.id} track={t} index={i + 1} currentTrack={currentTrack} isPlaying={isPlaying} onPlay={onPlay} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function LibraryPage({ onPlay, currentTrack, isPlaying }) {
  return (
    <div className="page-content">
      <div className="section-title" style={{ marginBottom: 24 }}>All Songs — {TRACKS.length} tracks</div>
      <table className="track-table">
        <thead>
          <tr><th>#</th><th>Title</th><th>Artist</th><th>Genre</th><th>Time</th></tr>
        </thead>
        <tbody>
          {TRACKS.map((t, i) => (
            <TrackRow key={t.id} track={t} index={i + 1} currentTrack={currentTrack} isPlaying={isPlaying} onPlay={onPlay} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlaylistPage({ playlist, onPlay, currentTrack, isPlaying }) {
  const tracks = TRACKS.filter(t => playlist.tracks.includes(t.id));
  return (
    <>
      <div className="playlist-hero">
        <div className="playlist-art" style={{ background: `linear-gradient(135deg, ${playlist.color}44, ${playlist.color}99)`, color: playlist.color }}>♪</div>
        <div className="playlist-info">
          <div className="playlist-label">Playlist</div>
          <div className="playlist-big-title">{playlist.name}</div>
          <div className="playlist-big-desc">{playlist.desc} · {tracks.length} songs</div>
        </div>
      </div>
      <div className="playlist-actions">
        <button className="play-all-btn" onClick={() => onPlay(tracks[0], tracks)}>
          {Icon.play} Play All
        </button>
      </div>
      <div className="page-content" style={{ paddingTop: 16 }}>
        <table className="track-table">
          <thead>
            <tr><th>#</th><th>Title</th><th>Artist</th><th>Genre</th><th>Time</th></tr>
          </thead>
          <tbody>
            {tracks.map((t, i) => (
              <TrackRow key={t.id} track={t} index={i + 1} currentTrack={currentTrack} isPlaying={isPlaying} onPlay={onPlay} queue={tracks} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function TrackRow({ track, index, currentTrack, isPlaying, onPlay, queue }) {
  const isActive = currentTrack?.id === track.id;
  return (
    <tr className={`track-row${isActive ? " active" : ""}`} onClick={() => onPlay(track, queue)}>
      <td className="track-num-cell">
        {isActive && isPlaying ? (
          <div className="mini-eq">
            <div className="eq-bar" /><div className="eq-bar" /><div className="eq-bar" /><div className="eq-bar" />
          </div>
        ) : (
          <span>{index}</span>
        )}
      </td>
      <td className="track-title-cell" style={isActive ? { color: "var(--accent)" } : {}}>{track.title}</td>
      <td className="track-artist-cell">{track.artist}</td>
      <td className="track-genre-cell">
        <span className="genre-badge" style={{ background: track.color + "22", color: track.color }}>{track.genre}</span>
      </td>
      <td className="track-dur-cell">{fmtTime(track.duration)}</td>
    </tr>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────
export default function BeatBox() {
  const [page, setPage] = useState("home");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState(TRACKS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(80);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    audio.src = currentTrack.src;
    audio.volume = volume / 100;
    setCurrentTime(0);
    if (isPlaying) audio.play().catch(() => {});
  }, [currentTrack]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => setCurrentTime(audio.currentTime);
    const ended = () => handleNext();
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("ended", ended);
    return () => { audio.removeEventListener("timeupdate", update); audio.removeEventListener("ended", ended); };
  }, [currentTrack, queue]);

  function handlePlay(track, q) {
    if (q) setQueue(q);
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  }

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (isPlaying) { audio.pause(); setIsPlaying(false); }
    else { audio.play().catch(() => {}); setIsPlaying(true); }
  }

  function handlePrev() {
    if (!currentTrack) return;
    const idx = queue.findIndex(t => t.id === currentTrack.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    setCurrentTrack(prev);
    setIsPlaying(true);
  }

  function handleNext() {
    if (!currentTrack) return;
    const idx = queue.findIndex(t => t.id === currentTrack.id);
    const next = queue[(idx + 1) % queue.length];
    setCurrentTrack(next);
    setIsPlaying(true);
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * currentTrack.duration;
    setCurrentTime(ratio * currentTrack.duration);
  }

  function openPlaylist(pl) {
    setSelectedPlaylist(pl);
    setPage("playlist");
  }

  const progress = currentTrack ? (currentTime / currentTrack.duration) * 100 : 0;

  const pageTitles = { home: "Home", search: "Search", library: "Library", playlist: selectedPlaylist?.name || "Playlist" };

  return (
    <>
      <style>{STYLES}</style>
      <audio ref={audioRef} />

      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">BEAT<span>BOX</span></div>
          </div>

          <nav className="sidebar-nav">
            <button className={`nav-item${page === "home" ? " active" : ""}`} onClick={() => setPage("home")}>
              {Icon.home}<span>Home</span>
            </button>
            <button className={`nav-item${page === "search" ? " active" : ""}`} onClick={() => setPage("search")}>
              {Icon.search}<span>Search</span>
            </button>
            <button className={`nav-item${page === "library" ? " active" : ""}`} onClick={() => setPage("library")}>
              {Icon.library}<span>Library</span>
            </button>
          </nav>

          <div className="sidebar-section">
            <div className="section-label">Playlists</div>
            {PLAYLISTS.map(pl => (
              <div
                key={pl.id}
                className={`playlist-item${page === "playlist" && selectedPlaylist?.id === pl.id ? " active" : ""}`}
                onClick={() => openPlaylist(pl)}
              >
                <div className="playlist-dot" style={{ background: pl.color }} />
                <span className="playlist-name">{pl.name}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="topbar">
            <div className="page-title">{pageTitles[page]}</div>
            {page !== "search" && (
              <div className="search-bar" onClick={() => setPage("search")}>
                {Icon.search}
                <input className="search-input" placeholder="Search songs..." readOnly />
              </div>
            )}
          </div>

          {page === "home" && <HomePage onPlay={handlePlay} currentTrack={currentTrack} isPlaying={isPlaying} onPlaylist={openPlaylist} />}
          {page === "search" && <SearchPage onPlay={handlePlay} currentTrack={currentTrack} isPlaying={isPlaying} />}
          {page === "library" && <LibraryPage onPlay={handlePlay} currentTrack={currentTrack} isPlaying={isPlaying} />}
          {page === "playlist" && selectedPlaylist && <PlaylistPage playlist={selectedPlaylist} onPlay={handlePlay} currentTrack={currentTrack} isPlaying={isPlaying} />}
        </main>

        {/* BOTTOM PLAYER */}
        <div className="player-bar">
          {/* Track Info */}
          <div className="player-track">
            {currentTrack ? (
              <>
                <div className={`player-vinyl${isPlaying ? " spin" : ""}`}>
                  <div className="vinyl-center" style={{ background: currentTrack.color, boxShadow: `0 0 8px ${currentTrack.color}` }} />
                </div>
                <div className="player-info">
                  <div className="player-title">{currentTrack.title}</div>
                  <div className="player-artist">{currentTrack.artist}</div>
                </div>
              </>
            ) : (
              <div className="no-track">Pick a song to play ♪</div>
            )}
          </div>

          {/* Controls + Progress */}
          <div className="player-controls">
            <div className="ctrl-btns">
              <button className="ctrl-btn" onClick={handlePrev}>{Icon.prev}</button>
              <button className="play-pause-btn" onClick={togglePlay}>
                {isPlaying ? Icon.pause : Icon.play}
              </button>
              <button className="ctrl-btn" onClick={handleNext}>{Icon.next}</button>
            </div>
            <div className="progress-row">
              <span className="time-label">{fmtTime(currentTime)}</span>
              <div className="prog-track" onClick={handleSeek}>
                <div className="prog-fill" style={{ width: `${progress}%`, background: currentTrack?.color || "var(--accent)" }} />
              </div>
              <span className="time-label right">{fmtTime(currentTrack?.duration || 0)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="player-volume">
            <div className="vol-icon">{Icon.vol}</div>
            <input
              className="vol-input"
              type="range" min="0" max="100"
              value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, var(--accent) ${volume}%, var(--border) ${volume}%)` }}
            />
          </div>
        </div>
      </div>
    </>
  );
}








