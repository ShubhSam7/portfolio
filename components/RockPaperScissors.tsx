"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import Image from "next/image";
import { createGame, gameReducer, moveDetails, moves, pickComputerMove, resolveRound, type Move } from "@/lib/rock-paper-scissors";

// The hands live in the gutters beside the 884px content column, so the game only shows when those gutters are wide enough.
const viewportQuery = "(min-width: 1440px) and (min-height: 640px)";
// Both fists bob five times (200ms each), then show their hands, hold, and your arm slides back out.
const shakeMs = 1000;
const holdMs = 1500;

function Hand({ move = "rock" }: { move?: Move }) {
  return <span className="rps-art"><Image src={moveDetails[move].image} width={1600} height={2000} alt="" draggable={false} unoptimized /></span>;
}

export function RockPaperScissors() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame);
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);
  const openRef = useRef(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const choices = useRef<(HTMLButtonElement | null)[]>([]);

  const cancelTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    busy.current = false;
  }, []);

  const close = useCallback((restoreFocus = true) => {
    cancelTimers();
    openRef.current = false;
    setOpen(false);
    dispatch({ type: "ready" });
    setAnnouncement("Game closed.");
    if (restoreFocus) requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }, [cancelTimers]);

  function openGame() {
    cancelTimers();
    dispatch({ type: "ready" });
    openRef.current = true;
    setOpen(true);
    setAnnouncement("Pick rock, paper or scissors. Keys R, P and S work too.");
    requestAnimationFrame(() => choices.current[0]?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    const viewport = window.matchMedia(viewportQuery);
    function sync() {
      setAvailable(viewport.matches);
      if (!viewport.matches && openRef.current) close(false);
    }
    sync();
    viewport.addEventListener("change", sync);
    return () => { viewport.removeEventListener("change", sync); cancelTimers(); };
  }, [cancelTimers, close]);

  const playRound = useCallback((move: Move) => {
    if (!openRef.current || busy.current) return;
    busy.current = true;
    const computer = pickComputerMove();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dispatch({ type: "start", player: move, computer });
    setAnnouncement("Rock, paper, scissors…");
    const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    later(reduced ? 100 : shakeMs, () => {
      dispatch({ type: "reveal" });
      const result = resolveRound(move, computer);
      setAnnouncement(`You played ${move}, the bot played ${computer}. ${result === "draw" ? "Draw." : result === "win" ? "You win." : "The bot wins."}`);
    });
    later(reduced ? 1200 : shakeMs + holdMs, () => {
      busy.current = false;
      dispatch({ type: "ready" });
      requestAnimationFrame(() => { if (openRef.current && document.activeElement === document.body) choices.current[moves.indexOf(move)]?.focus({ preventScroll: true }); });
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) || document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      const index = ["r", "p", "s"].indexOf(event.key.toLowerCase());
      if (index !== -1) { event.preventDefault(); playRound(moves[index]); }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close, playRound]);

  const shaking = game.phase === "shaking";
  const revealed = game.phase === "result";
  const outcome = revealed ? game.result === "win" ? "you-win" : game.result === "loss" ? "bot-wins" : "is-draw" : "";
  const yourHand = revealed && game.playerMove ? game.playerMove : "rock";
  const botHand = revealed && game.computerMove ? game.computerMove : "rock";

  return <aside className={`rps ${open ? "is-open" : ""} ${shaking ? "is-shaking" : ""} ${revealed ? "is-revealed" : ""} ${outcome}`} aria-label="Rock paper scissors" hidden={!available} inert={!available}>
    <button ref={launcher} type="button" className="rps-launch" onClick={openGame} aria-expanded={open} tabIndex={open ? -1 : 0}>Play</button>

    <div className="rps-bot" role="img" aria-label={`Bot’s hand: ${botHand}`}><Hand move={botHand} /></div>

    <div className="rps-arena" inert={!open}>
      <button type="button" className="rps-close" onClick={() => close()} aria-label="Close game" title="Close (Escape)">x</button>
      <button type="button" className="rps-clear" onClick={() => { if (busy.current) return; dispatch({ type: "reset" }); setAnnouncement("Scores cleared."); }}>Clear</button>
      <b className="rps-score is-you" aria-label={`Your score ${game.playerScore}`}>{game.playerScore}</b>
      <b className="rps-score is-bot" aria-label={`Bot score ${game.computerScore}`}>{game.computerScore}</b>

      <div className="rps-choices" role="group" aria-label="Choose your hand" inert={game.phase !== "ready"}>
        {moves.map((move, i) => <button key={move} ref={node => { choices.current[i] = node; }} type="button" className="rps-choice" aria-label={`Play ${move}`} title={`${moveDetails[move].label} (${moveDetails[move].key})`} onClick={() => playRound(move)}>
          <Hand move={move} />
        </button>)}
      </div>

      <div className="rps-you" role="img" aria-label={`Your hand: ${yourHand}`}><Hand move={yourHand} /></div>
      <p className="rps-sr" role="status" aria-live="polite">{announcement}</p>
    </div>
  </aside>;
}
