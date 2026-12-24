import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import files from "@/content/code-paths.json";
import facts from "@/content/measurements.json";
import { usePlayback } from "./Film";

function Bands() {
  const [score, update] = useState(60);
  const labels = ["Low", "Medium", "High", "Critical"];
  const i = score < 30 ? 0 : score < 50 ? 1 : score < 70 ? 2 : 3;
  return (
    <section className="experiment" data-rise>
      <div>
        <span className="eyebrow">Trà Linh demo / Test data</span>
        <h3>Four priority bands.</h3>
        <p>
          The simulator groups incoming reports by score. Its 12-event scenario
          combines web forms, phone calls and delayed reports.
        </p>
      </div>
      <div className="meter">
        <output>
          {score} · {labels[i]}
        </output>
        <input
          type="range"
          aria-label="Scenario score"
          value={score}
          min={0}
          max={100}
          onChange={(e) => update(+e.target.value)}
        />
        <div className="axis">
          <span>0–29</span>
          <span>30–49</span>
          <span>50–69</span>
          <span>70+</span>
        </div>
      </div>
    </section>
  );
}
function Landing() {
  const [speed, setSpeed] = useState(3);
  const [angle, setAngle] = useState(15);
  const correct = Math.cos((angle * Math.PI) / 180) >= 0.9;
  const path =
    facts["asteroidlandingship-game"].source.replace("/tree/", "/blob/") +
    "/README.md";
  return (
    <section className="experiment" data-rise>
      <div className="meter">
        <span className="eyebrow">Landing check / Example contact</span>
        <h3>
          {speed >= 4 ? "Too fast" : !correct ? "Too tilted" : "Soft landing"}
        </h3>
        <label>
          Impact speed · {speed.toFixed(1)}
          <input
            aria-label="Impact speed"
            type="range"
            min={0}
            max={8}
            step=".1"
            value={speed}
            onChange={(e) => setSpeed(+e.target.value)}
          />
        </label>
        <label>
          Angle · {angle}°
          <input
            aria-label="Angle"
            type="range"
            min={-60}
            max={60}
            value={angle}
            onChange={(e) => setAngle(+e.target.value)}
          />
        </label>
        <a href={path} target="_blank" rel="noreferrer">
          Game rules ↗
        </a>
      </div>
      <svg viewBox="0 0 400 250" className="lander" aria-hidden="true">
        <path
          d="M20 202H380M160 191h80m-105 20h130"
          stroke="currentColor"
          fill="none"
        />
        <g fill="currentColor">
          {Array.from({ length: 28 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 93) % 392}
              cy={(i * 67) % 172}
              r={i % 3 === 1 ? 1.6 : 1}
            />
          ))}
        </g>
        <g
          transform={"translate(200 114) rotate(" + angle + ")"}
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        >
          <path d="M-36 22V-18L-19-37H19L36-18V22ZM-28 22l-17 32h-14m87-32 17 32h14M-16 22l-8 13h48l-8-13" />
          <circle r="13" cy="-6" />
          <path
            fill="currentColor"
            d={"M-9 41H9L0 " + (45 + speed * 4) + "Z"}
          />
        </g>
      </svg>
    </section>
  );
}
function Court() {
  const palettes = [
    ["Classic", "#fff", "#121212"],
    ["Neon", "#e3ff25", "#37145f"],
    ["Space", "#86e4ff", "#161f36"],
    ["Retro", "#f8b640", "#621c13"],
    ["Ocean", "#effffe", "#036d86"],
  ];
  const [i, select] = useState(0);
  return (
    <section className="experiment" data-rise>
      <div
        className="court"
        style={{ color: palettes[i][1], background: palettes[i][2] }}
        aria-hidden="true"
      >
        <i />
        <i />
        <b />
      </div>
      <div>
        <span className="eyebrow">Theme study / Illustrative palettes</span>
        <h3>Five courts, one match.</h3>
        <div className="choices">
          {palettes.map(([name], n) => (
            <button key={n} aria-pressed={i === n} onClick={() => select(n)}>
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function Easing() {
  const [ease, choose] = useState("power3.out");
  const panel = useRef<HTMLDivElement>(null);
  const { playing, reduced } = usePlayback();
  useLayoutEffect(() => {
    if (!playing || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ease-bar",
        { scaleX: 0.08 },
        {
          scaleX: 1,
          ease,
          duration: 1.15,
          stagger: 0.09,
          repeat: 1,
          yoyo: true,
        },
      );
    }, panel);
    return () => ctx.revert();
  }, [ease, reduced, playing]);
  return (
    <section className="experiment" data-rise>
      <div>
        <span className="eyebrow">Interactive timing study</span>
        <h3>Try a different ease.</h3>
        <div className="choices">
          {["power3.out", "back.out", "elastic.out"].map((s) => (
            <button key={s} aria-pressed={s === ease} onClick={() => choose(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="ease-chart" ref={panel}>
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} className="ease-bar" />
        ))}
      </div>
    </section>
  );
}

export function ArchiveInteraction({ id }: { id: string }) {
  if (id === "sos-flow") return <Bands />;
  if (id === "asteroidlandingship-game") return <Landing />;
  if (id === "pongsocket") return <Court />;
  if (id === "gsap") return <Easing />;
  const source = files[id as keyof typeof files];
  if (!source) return null;
  return (
    <section className="experiment file-trail" data-rise>
      <div>
        <span className="eyebrow">Source files / GitHub</span>
        <h3>{source.title}</h3>
      </div>
      <div>
        {source.steps.map(({ path, name }, i) => (
          <a
            href={
              source.base + path.split("/").map(encodeURIComponent).join("/")
            }
            target="_blank"
            rel="noreferrer"
            key={path}
          >
            <span>0{i + 1}</span>
            <span>
              {name}
              <code>{path.split("/").slice(-2).join("/")}</code>
            </span>
            <span>↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
