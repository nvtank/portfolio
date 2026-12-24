import Image from "next/image";
import {
  useRef,
  useState,
  useEffect,
  useSyncExternalStore,
  useId,
} from "react";
import cases from "@/content/cases.json";
import audit from "@/content/audit.json";
import layouts from "@/content/diagram-layouts.json";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const small = "(max-width: 760px)";
const subscribe = (listener: () => void) => {
  const media = matchMedia(small);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
};
const snapshot = () => matchMedia(small).matches;

export const studyFor = (id: string) => cases[id as keyof typeof cases];
const number = (i: number) => String(i + 1).padStart(2, "0");

export function Architecture({
  id,
  animate,
}: {
  id: string;
  animate: boolean;
}) {
  const [showAudit, setAudit] = useState(false);
  const maskId = "route-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const { nodes, flow, kind } = showAudit ? audit : studyFor(id);
  const model = showAudit ? id + "-audit" : id;
  const [selected, select] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState(1);
  const node = nodes[selected];
  const narrow = useSyncExternalStore(subscribe, snapshot, () => false);
  const board =
    layouts[model as keyof typeof layouts][narrow ? "mobile" : "desktop"];
  const { width, height, rects: positions, paths } = board;
  const path = "/diagrams/" + model;
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!animate) return;
    const box = frame.current!;
    const sheet = box.closest<HTMLElement>(".sheet")!;
    gsap.registerPlugin(ScrollTrigger);
    let context: gsap.Context | undefined;
    const draw = () => {
      context = gsap.context(() => {
        gsap.fromTo(
          box.querySelectorAll(".wire path"),
          { strokeDashoffset: 0.12 },
          {
            strokeDashoffset: -1,
            duration: 1,
            stagger: 0.4,
            ease: "none",
            scrollTrigger: {
              trigger: box,
              scroller: sheet,
              start: "top 92%",
              end: "bottom 38%",
              scrub: 0.42,
            },
          },
        );
      }, box);
    };
    if (sheet.hasAttribute("data-settled")) draw();
    else sheet.addEventListener("case-ready", draw, { once: true });
    return () => {
      sheet.removeEventListener("case-ready", draw);
      context?.revert();
    };
  }, [board, animate]);
  const image = (
    <Image
      src={path + (narrow ? "-mobile" : "") + ".svg"}
      alt={flow + " — " + nodes.map((n) => n.name).join(", ")}
      width={width}
      height={height}
      unoptimized
      loading="eager"
    />
  );
  return (
    <section
      className="architecture chapter"
      aria-label="Project architecture"
      tabIndex={-1}
    >
      <div className="chapter-heading" data-rise>
        <div>
          <span className="kicker">{kind}</span>
          <h3>{flow}</h3>
        </div>
        <div className="fig-actions">
          <button
            onClick={() => {
              setScale(1);
              zoom.current?.showModal();
              zoom.current?.querySelector(".pan")?.scrollTo(0, 0);
            }}
          >
            Expand ↗
          </button>
          <a href={path + ".drawio"} download>
            Download .drawio ↓
          </a>
        </div>
      </div>
      {id === "cloud-native-self-healing" && (
        <div
          className="model-switch"
          role="group"
          aria-label="Architecture views"
        >
          {["Recovery path", "State & audit"].map((label, i) => (
            <button
              key={label}
              aria-pressed={showAudit === Boolean(i)}
              onClick={() => {
                select(0);
                setAudit(Boolean(i));
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="walkthrough" data-nodes={nodes.length} key={model}>
        <div className="blueprint">
          <div className="diagram-surface" ref={frame}>
            {image}
            <svg
              className="wire"
              aria-hidden="true"
              viewBox={"0 0 " + width + " " + height}
            >
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse">
                  <rect width={width} height={height} fill="white" />
                  {board.labels.map(([x, y, w, h], i) => (
                    <rect
                      key={i}
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      fill="black"
                    />
                  ))}
                </mask>
              </defs>
              <g mask={"url(#" + maskId + ")"}>
                {paths.map((d, i) => (
                  <path key={i} pathLength="1" d={d} />
                ))}
              </g>
            </svg>
            {positions.map(([x, y, w, h], i) => (
              <button
                key={i}
                aria-label={"Inspect " + nodes[i].name}
                aria-pressed={selected === i}
                onClick={() => select(i)}
                style={{
                  left: (x * 100) / width + "%",
                  top: (y * 100) / height + "%",
                  width: (w * 100) / width + "%",
                  height: (h * 100) / height + "%",
                }}
              />
            ))}
          </div>
        </div>
        <div className="explanation">
          <div className="step-index" role="group" aria-label="Diagram steps">
            {nodes.map((item, i) => (
              <button
                key={i}
                title={item.name}
                aria-label={number(i) + " " + item.name}
                aria-pressed={i === selected}
                onClick={() => select(i)}
              >
                {number(i)}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="step-copy" key={selected}>
              <span className="kicker">
                {node.name !== node.role ? node.name + " · " : ""}
                {node.tech}
              </span>
              <h4>{node.role}</h4>
              <p>{node.body}</p>
            </div>
          </div>
          <button
            className="advance"
            onClick={() => select((selected + 1) % nodes.length)}
          >
            {selected === nodes.length - 1
              ? "Start again ↺"
              : "Next · " + nodes[selected + 1].name + " →"}
          </button>
        </div>
      </div>
      <dialog
        ref={zoom}
        aria-label={flow}
        className="diagram-zoom"
        data-lenis-prevent
        onKeyDown={(e) => e.stopPropagation()}
        onCancel={(e) => e.stopPropagation()}
      >
        <div>
          <button
            disabled={scale <= 1}
            onClick={() => setScale(scale - 0.5)}
            aria-label="Zoom out"
          >
            −
          </button>
          <button onClick={() => setScale(1)} aria-label="Reset zoom">
            {scale * 100}%
          </button>
          <button
            disabled={scale >= 3}
            onClick={() => setScale(scale + 0.5)}
            aria-label="Zoom in"
          >
            +
          </button>
          <button onClick={() => zoom.current?.close()}>Close ×</button>
        </div>
        <div className="pan">
          <div style={{ width: scale * 100 + "%" }}>{image}</div>
        </div>
      </dialog>
    </section>
  );
}
