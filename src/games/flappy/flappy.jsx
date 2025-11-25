import React, { useRef, useEffect, useState } from "react";
import "./flappy.css"; // vezi fișierul mai jos

export default function FlappyBird() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try { return parseInt(localStorage.getItem("flappy_best") || "0", 10); } catch(e){return 0;}
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    // canvas logical size
    const W = 480;
    const H = 640;
    canvas.width = W;
    canvas.height = H;

    // game state
    let bird = { x: 90, y: H/2, vy: 0, radius: 14 };
    const gravity = 0.2;
    const flapStrength = -3;
    let pipes = []; // array of {x, gapY, width}
    const pipeWidth = 60;
    const gapHeight = 160;
    let frame = 0;
    let speed = 2.2;
    let started = false;
    let over = false;

    function reset() {
      bird = { x: 90, y: H/2, vy: 0, radius: 14 };
      pipes = [];
      frame = 0;
      speed = 2.2;
      started = false;
      over = false;
      setScore(0);
      setRunning(false);
    }

    function spawnPipe() {
      const margin = 60;
      const gapY = margin + Math.random() * (H - margin*2 - gapHeight);
      pipes.push({ x: W + 20, gapY, width: pipeWidth, passed: false });
    }

    function flap() {
      if (over) {
        reset();
        return;
      }
      bird.vy = flapStrength;
      started = true;
      setRunning(true);
    }

    function collide() {
      // ground/ciel
      if (bird.y + bird.radius >= H - 40) return true;
      if (bird.y - bird.radius <= 0) return true;
      // pipes
      for (let p of pipes) {
        // pipe top rect: x..x+width, 0..p.gapY
        // pipe bottom rect: x..x+width, p.gapY+gapHeight..H
        if (bird.x + bird.radius > p.x && bird.x - bird.radius < p.x + p.width) {
          if (bird.y - bird.radius < p.gapY || bird.y + bird.radius > p.gapY + gapHeight) {
            return true;
          }
        }
      }
      return false;
    }

    function update() {
      frame++;
      if (started && !over) {
        // physics
        bird.vy += gravity;
        bird.y += bird.vy;
        // spawn pipes slowly
        if (frame % 110 === 0) spawnPipe();

        // move pipes
        for (let p of pipes) {
          p.x -= speed;
          // scoring
          if (!p.passed && p.x + p.width < bird.x) {
            p.passed = true;
            setScore(s => {
              const ns = s + 1;
              if (ns > best) {
                s = s + 1;
                setBest(ns);
                try { localStorage.setItem("flappy_best", ns.toString()); } catch(e){}
              }
              return ns;
            });
          }
        }
        // remove offscreen
        pipes = pipes.filter(p => p.x + p.width > -40);

        // slowly increase difficulty
        if (frame % 1000 === 0) speed += 0.15;
      }
      // collision
      if (started && !over && collide()) {
        over = true;
        setRunning(false);
      }
    }

    function drawBackground() {
      // sky
      const grad = ctx.createLinearGradient(0,0,0,H);
      grad.addColorStop(0, "#87CEEB");
      grad.addColorStop(1, "#b6e0ff");
      ctx.fillStyle = grad;
      ctx.fillRect(0,0,W,H);

      // ground
      ctx.fillStyle = "#6b4f2b";
      ctx.fillRect(0,H-40,W,40);
      ctx.fillStyle = "#5a3f21";
      for (let i=0;i<20;i++){
        ctx.fillRect((i*40 + (frame*0.6)%40), H-40, 20, 8);
      }
    }

    function drawBird() {
      // simple circle bird with wing tilt based on vy
      ctx.save();
      ctx.translate(bird.x, bird.y);
      const rot = Math.max(-0.6, Math.min(1.2, bird.vy * 0.03));
      ctx.rotate(rot);
      // body
      ctx.fillStyle = "#FFDD57";
      ctx.beginPath();
      ctx.arc(0, 0, bird.radius, 0, Math.PI*2);
      ctx.fill();
      // beak
      ctx.fillStyle = "#ff8a00";
      ctx.beginPath();
      ctx.moveTo(bird.radius, 0);
      ctx.lineTo(bird.radius+12, -6);
      ctx.lineTo(bird.radius+12, 6);
      ctx.closePath();
      ctx.fill();
      // eye
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(4, -4, 2.6, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    }

    function drawPipes() {
      ctx.fillStyle = "#2b8f2b";
      for (let p of pipes) {
        // top
        ctx.fillRect(p.x, 0, p.width, p.gapY);
        // bottom
        ctx.fillRect(p.x, p.gapY + gapHeight, p.width, H - (p.gapY + gapHeight) - 40);
        // caps (rounded)
        ctx.fillStyle = "#266e26";
        ctx.fillRect(p.x, p.gapY - 10, p.width, 10); // top cap
        ctx.fillRect(p.x, p.gapY + gapHeight, p.width, 10); // bottom cap
        ctx.fillStyle = "#2b8f2b";
      }
    }

    function drawUI() {
      ctx.font = "bold 32px Arial";
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillText(`Score: ${score}`, 18, 44);
      ctx.fillStyle = "#fff";
      ctx.fillText(`Score: ${score}`, 20, 46);

      ctx.font = "16px Arial";
      ctx.fillStyle = "#fff";
      ctx.fillText(`Best: ${best}`, W-110, 34);

      if (!started && !over) {
        ctx.font = "24px Arial";
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.fillText("Click / Space to flap", W/2 - 110, H/2 - 20);
        ctx.fillStyle = "#fff";
        ctx.fillText("Click / Space to flap", W/2 - 112, H/2 - 22);
      }

      if (over) {
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(W/2 - 140, H/2 - 70, 280, 140);
        ctx.fillStyle = "#fff";
        ctx.font = "28px Arial";
        ctx.fillText("Game Over", W/2 - 70, H/2 - 20);
        ctx.font = "18px Arial";
        ctx.fillText(`Score: ${score}`, W/2 - 30, H/2 + 12);
        ctx.fillText("Click / Space to restart", W/2 - 110, H/2 + 46);
      }
    }

    function loop() {
      update();
      // clear
      ctx.clearRect(0,0,W,H);
      drawBackground();
      drawPipes();
      drawBird();
      drawUI();
      rafRef.current = requestAnimationFrame(loop);
    }

    // event handlers
    function onPointer(e) {
      flap();
    }
    function onKey(e) {
      if (e.code === "Space") {
        e.preventDefault();
        flap();
      }
    }

    canvas.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);

    // start loop
    loop();

    // cleanup
    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [best]); // re-init only if best changes (rare)

  return (
    <div className="flappy-page">
      <div className="flappy-shell">
        <div className="flappy-header">
          <h2>Flappy — Game</h2>
          <div className="scorebox">
            <div>Score: <strong>{score}</strong></div>
            <div>Best: <strong>{best}</strong></div>
          </div>
        </div>

        <div className="canvas-wrap">
          <canvas ref={canvasRef} className="flappy-canvas" />
        </div>

        <div className="controls">
          <button
            className="flap-btn"
            onClick={() => {
              // emulate flap via programmatic click: dispatch a pointerdown on canvas
              const c = document.querySelector(".flappy-canvas");
              if (c) c.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
            }}
          >
            Flap
          </button>

          <button
            className="reset-btn"
            onClick={() => {
              // restart by simulating click when over
              const c = document.querySelector(".flappy-canvas");
              if (c) c.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
            }}
          >
            Start / Restart
          </button>
        </div>

        <div className="notice">
          Controls: Click / Tap / Space. Game stores best score in localStorage.
        </div>
      </div>
    </div>
  );
}
