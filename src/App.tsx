import React, { useState } from "react";
import { HashRouter, Routes, Route, NavLink } from "react-router";
import { SITE_LOGO_SRC } from "./constants/assets";
import backgroundVideo from "./imports/KGDvF1UBHEry7.mp4";

const evidencePhotoModules = import.meta.glob("./assets/hero/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const evidencePhotos = Object.entries(evidencePhotoModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, photo]) => photo);

function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 md:p-6 flex justify-between items-center mix-blend-difference text-neutral-500 text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] uppercase font-mono">
      <NavLink
        to="/"
        className="hover:text-white transition-colors shrink-0 flex items-center gap-2"
      >
        <img src={SITE_LOGO_SRC} alt="GroveWare logo" className="w-4 h-4 object-contain" />
        <span>[ G R O V E W A R E ]</span>
      </NavLink>
      <div className="flex gap-4 md:gap-12">
        <NavLink
          to="/evidence"
          className={({ isActive }) =>
            isActive ? "text-white" : "hover:text-neutral-300 transition-colors"
          }
        >
          [ EVIDENCE ]
        </NavLink>
        <NavLink
          to="/portal"
          className={({ isActive }) =>
            isActive ? "text-[#d71920]" : "hover:text-neutral-300 transition-colors"
          }
        >
          [ PORTAL ]
        </NavLink>
      </div>
    </nav>
  );
}

function VideoBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="home-backdrop absolute min-h-full min-w-full object-cover top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 mix-blend-screen"
      />
      <div className="absolute inset-0 bg-[#d71920]/55 mix-blend-color" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/65 to-black" />
    </div>
  );
}

function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    try {
      const scriptURL =
        "https://script.google.com/macros/s/AKfycbz6KO3dtZNtcMEzyTgqG9AtCsWX-h3qssk6zIFh30JlXw340qqGk2NhPVmSxBobxK1z/exec";
      const formData = new URLSearchParams();
      formData.append("email", email);
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      });
      setSubmitted(true);
    } catch {
      alert("NETWORK ERROR. SECURE LINK FAILED.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-black text-white">
      <VideoBackdrop />
      <div className="relative flex flex-1 flex-col items-center justify-center px-4">
        <div className="max-w-4xl w-full text-center space-y-16">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-8xl font-serif tracking-tight text-white cursor-default">
              The Unfair Advantage.
            </h1>
            <p className="text-neutral-500 text-xs md:text-sm tracking-[0.1em] max-w-lg mx-auto uppercase font-mono leading-relaxed">
              Some questions don't have answers. Some advantages don't have explanations. You either
              know, or you don't.
            </p>
          </div>
          {submitted ? (
            <div className="max-w-md mx-auto space-y-6 relative z-10 w-full mt-12 bg-black/20 p-8 backdrop-blur-md border border-neutral-900/50">
              <div className="text-[#d71920] text-xs font-mono tracking-[0.3em] uppercase animate-pulse mb-6">
                Link Dispatched
              </div>
              <p className="text-neutral-400 text-[10px] tracking-[0.2em] font-mono leading-relaxed uppercase">
                A secure registration link has been routed to
                <br />
                <span className="text-white mt-4 block text-xs tracking-widest">{email}</span>
              </p>
              <div className="mt-8 pt-6 border-t border-neutral-800">
                <p className="text-neutral-600 text-[9px] tracking-[0.1em] font-mono uppercase">
                  Await further instructions.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto space-y-6 relative z-10 w-full mt-12 bg-black/20 p-8 backdrop-blur-md border border-neutral-900/50"
            >
              <h2 className="text-neutral-400 text-[10px] tracking-[0.3em] uppercase font-mono text-center mb-8">
                Request Secure Link
              </h2>
              <div className="space-y-4">
                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ENTER EMAIL ADDRESS"
                    className="w-full bg-transparent border-b border-neutral-800 py-3 px-2 text-center text-white font-mono tracking-widest text-xs focus:outline-none focus:border-[#d71920] transition-colors placeholder:text-neutral-700 uppercase"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] bg-[#d71920] w-0 group-focus-within:w-full transition-all duration-700 ease-in-out" />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-8 bg-transparent border border-neutral-800 text-neutral-300 font-mono text-xs tracking-widest uppercase py-4 hover:bg-[#d71920] hover:text-black hover:border-[#d71920] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Transmitting..." : "Transmit Request"}
              </button>
            </form>
          )}
        </div>
      </div>
      <footer className="absolute bottom-6 w-full text-center">
        <a
          href="https://www.willwingrove.com/"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-600 text-[10px] tracking-[0.2em] uppercase font-mono hover:text-neutral-300 transition-colors"
        >
          © 2026 GroveWare. All rights reserved.
        </a>
      </footer>
    </div>
  );
}

function PhotoSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="evidence-sequence" aria-hidden={duplicate || undefined}>
      {evidencePhotos.map((photo, index) => (
        <div
          className="group relative aspect-[16/10] w-[92vw] max-w-[80rem] shrink-0 overflow-hidden border border-neutral-900 bg-neutral-950 sm:w-[88vw] md:w-[82vw] lg:w-[76vw]"
          key={`${duplicate ? "duplicate" : "original"}-${photo}`}
        >
          <img
            src={photo}
            alt={duplicate ? "" : `Carleton Ravens lacrosse evidence file ${index + 1}`}
            draggable="false"
            className="h-full w-full scale-[1.03] object-cover opacity-55 blur-[3px] grayscale-[25%] transition duration-700 group-hover:scale-[1.05] group-hover:opacity-100 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
          <span className="absolute left-3 top-3 font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-300/65">
            FILE-{String(index + 1).padStart(3, "0")}
          </span>
          <div className="absolute right-3 top-3 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d71920]" />
            <span className="font-mono text-[8px] uppercase tracking-widest text-[#d71920]/80">
              Captured
            </span>
          </div>
          <p className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-400">
            Outcome documented. Explanation withheld.
          </p>
        </div>
      ))}
    </div>
  );
}

function Evidence() {
  return (
    <div className="relative flex min-h-screen flex-col justify-start overflow-hidden bg-black pb-12 pt-24">
      <VideoBackdrop />
      <div className="relative z-10 mb-6 flex items-center gap-4 px-6 md:px-12 lg:px-20">
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.3em] text-neutral-700">
          Main Access
        </span>
        <div className="h-px flex-1 bg-neutral-900" />
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.3em] text-neutral-700">
          Continuous Archive
        </span>
      </div>
      <div className="evidence-viewport relative z-10">
        <div className="evidence-track">
          <PhotoSequence />
          <PhotoSequence duplicate />
        </div>
      </div>
    </div>
  );
}

function Portal() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-black text-white items-center justify-center">
      <div className="w-full max-w-sm p-8 border border-neutral-900 bg-neutral-950/50 backdrop-blur-md">
        <h2 className="text-sm font-mono text-white tracking-[0.2em] uppercase mb-8 text-center">
          Secure Link Authentication
        </h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-neutral-500 uppercase font-mono tracking-widest">
              Identifier
            </label>
            <input
              type="text"
              className="w-full bg-black border border-neutral-800 p-3 text-sm text-[#d71920] font-mono focus:outline-none focus:border-[#d71920] transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-neutral-500 uppercase font-mono tracking-widest">
              Passphrase
            </label>
            <input
              type="password"
              className="w-full bg-black border border-neutral-800 p-3 text-sm text-[#d71920] font-mono focus:outline-none focus:border-[#d71920] transition-colors"
            />
          </div>
          <button className="w-full bg-white text-black font-mono text-xs tracking-widest uppercase py-4 hover:bg-[#d71920] transition-colors mt-4">
            Initialize Link
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="bg-black min-h-screen text-neutral-300 selection:bg-[#d71920] selection:text-black">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/evidence" element={<Evidence />} />
          <Route path="/portal" element={<Portal />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
