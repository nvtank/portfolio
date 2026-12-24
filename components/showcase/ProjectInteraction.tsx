import { useState } from "react";
import { ArchiveInteraction } from "./ArchiveInteraction";
import trip from "@/content/trip.json";
import facts from "@/content/measurements.json";

const measurements = (id: string) => facts[id as keyof typeof facts];

export function Measures({ id }: { id: string }) {
  const { stats, source, context } = measurements(id);
  return (
    <aside aria-label="Project figures" className="case-data">
      <dl>
        {stats.map(({ value, label, unit }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd aria-label={value.toLocaleString("en-US") + unit}>
              <span aria-hidden="true" data-count={value}>
                {value.toLocaleString("en-US")}
              </span>
              {unit}
            </dd>
          </div>
        ))}
      </dl>
      <a href={source} target="_blank" rel="noreferrer">
        {context} ↗
      </a>
    </aside>
  );
}

function Incident() {
  const [index, choose] = useState(0);
  const outcomes = [
    [
      "202",
      "Valid alert",
      "The receiver accepts the alert and queues one incident. In the local dry run the worker selected PATCH_MEMORY_LIMIT and drained the queue without changing a live pod.",
    ],
    [
      "409",
      "Duplicate alert",
      "The same incident arrives again. The idempotency check rejects it before a second repair can enter the queue.",
    ],
    [
      "403",
      "Tenant mismatch",
      "The tenant in a query or header conflicts with the requested scope. The receiver rejects the request before handing anything to the worker.",
    ],
  ];
  return (
    <section className="experiment incident" data-rise>
      <div>
        <span className="eyebrow">Webhook tests / POST /alerts</span>
        <h3>
          One endpoint.
          <br />
          Three outcomes.
        </h3>
        <div className="choices">
          {outcomes.map(([code, label], i) => (
            <button
              key={code}
              onClick={() => choose(i)}
              aria-pressed={i === index}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="response" aria-live="polite">
        <strong>{outcomes[index][0]}</strong>
        <p>{outcomes[index][2]}</p>
      </div>
      <small>
        The local run covered the receiver and worker. Peak throughput and p99
        latency on EKS were still unmeasured.
      </small>
    </section>
  );
}

function Classifiers() {
  const [clean, setClean] = useState(false);
  const rows: [string, number, number][] = [
    ["EfficientNetV2-RW-S", 98.58, 98.08],
    ["ConvNeXt-Tiny", 98.63, 97.53],
    ["ResNet50", 98.03, 97.45],
    ["EfficientNet-B0", 98.48, 96.42],
  ];
  const metric = clean ? 1 : 2;
  return (
    <section className="experiment lab-table" data-rise>
      <div>
        <span className="eyebrow">Model comparison / F1</span>
        <h3>What happens when the image changes?</h3>
        <p>
          ConvNeXt leads on clean images. EfficientNetV2 gives up only 0.50
          percentage points on the robustness suite.
        </p>
      </div>
      <div>
        <div className="choices">
          <button aria-pressed={!clean} onClick={() => setClean(false)}>
            Robust average
          </button>
          <button aria-pressed={clean} onClick={() => setClean(true)}>
            Clean images
          </button>
        </div>
        <div className="rankings" aria-live="polite">
          {[...rows]
            .sort((a, b) => b[metric] - a[metric])
            .map((row) => (
              <div key={row[0]}>
                {row[0]}
                <b>{row[metric]}%</b>
                <i
                  style={{
                    transform: "scaleX(" + (row[metric] - 95) / 5 + ")",
                  }}
                />
              </div>
            ))}
        </div>
        <div className="axis">
          <span>95% F1</span>
          <span>100%</span>
        </div>
      </div>
    </section>
  );
}

function Playback() {
  const [time, seek] = useState(18);
  const point = trip[time];
  const url = facts.driveiq.source.replace(
    "artifacts/sample_report.json",
    "data/sample_trip_critical.csv",
  );
  return (
    <section className="experiment telemetry" data-rise>
      <div>
        <span className="eyebrow">
          Critical trip / 00:{String(point.second).padStart(2, "0")}
        </span>
        <h3>
          {point.speed.toFixed(1)} <em>km/h</em>
        </h3>
        <p>
          Lane offset {point.offset.toFixed(2)} m<br />
          Time to collision {point.ttc.toFixed(2)} s
        </p>
        <a href={url} target="_blank" rel="noreferrer">
          Source telemetry ↗
        </a>
      </div>
      <div>
        <div className="track-bars" aria-hidden="true">
          {trip.map(({ speed, second }, i) => (
            <i
              key={second}
              style={{ height: (speed / 70) * 100 + "%" }}
              data-past={i <= time}
            />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={trip.length - 1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Replay telemetry in seconds"
        />
        <div className="axis">
          <span>00:00</span>
          <button onClick={() => seek(18)}>Peak risk at 00:18 ↑</button>
          <span>00:29</span>
        </div>
      </div>
    </section>
  );
}

function Seating() {
  const [vip, select] = useState(true);
  return (
    <section className="experiment seating" data-rise>
      <div className="auditorium" aria-hidden="true">
        <span>Stage</span>
        {Array.from({ length: 200 }, (_, i) => (
          <i key={i} data-lit={i < 40 === vip} />
        ))}
      </div>
      <div>
        <span className="eyebrow">Concert / Example layout</span>
        <h3>{vip ? "40 VIP" : "160 standard"} seats</h3>
        <p>
          Each row holds 20 seats. A buyer can hold up to four while checking
          out. The server sets the expiry time so reopening the browser
          preserves the same deadline.
        </p>
        <div className="choices">
          <button aria-pressed={vip} onClick={() => select(true)}>
            VIP · 2 rows
          </button>
          <button aria-pressed={!vip} onClick={() => select(false)}>
            Standard · 8 rows
          </button>
        </div>
      </div>
    </section>
  );
}

function DesktopProfiles() {
  const [profile, choose] = useState(1);
  return (
    <section className="experiment nix-panel" data-rise>
      <div>
        <span className="eyebrow">NixOS 25.11 / Install profiles</span>
        <h3>Build a workstation in layers.</h3>
        <div className="choices">
          {["Core", "Desktop", "Full"].map((s, i) => (
            <button
              key={s}
              aria-pressed={i === profile}
              onClick={() => choose(i)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="terminal" aria-live="polite">
        <div>nvtank@workstation</div>
        <code>
          $ ./install.sh --profile {["core", "desktop", "full"][profile]}{" "}
          --dry-run
        </code>
        <p>+ Git, Zsh, fonts and CLI tools</p>
        {profile >= 1 && <p>+ Hyprland, Quickshell, GNOME and Kitty</p>}
        {profile === 2 && (
          <p>+ Language runtimes, AWS CLI, Kubernetes and Terraform tooling</p>
        )}
      </div>
    </section>
  );
}

function Basket() {
  const [part, select] = useState(0);
  const sections = ["ETL contracts", "Dashboard", "Mining & recommendations"];
  return (
    <section className="experiment basket" data-rise>
      <div>
        <span className="eyebrow">Quality checks / Offline suite</span>
        <h3>104 tests passed.</h3>
        <p>
          {
            [
              "51 checks cover table contracts and transformations. Targeted ETL coverage reached 97.52%.",
              "28 tests cover the dashboard, including navigation across all six pages. Package coverage reached 81.48%.",
              "25 deterministic tests exercise basket mining and recommendation logic.",
            ][part]
          }
        </p>
      </div>
      <div>
        {sections.map((title, i) => (
          <button aria-pressed={i === part} onClick={() => select(i)} key={i}>
            <span>{title}</span>
            <b>{[51, 28, 25][i]}</b>
            <i
              style={{
                width: [100, (28 / 51) * 100, (25 / 51) * 100][i] + "%",
              }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

function Paths({ isStore }: { isStore: boolean }) {
  const [active, select] = useState(0);
  const rows = isStore
    ? [
        [
          "Product discovery",
          "Shoppers can browse the catalog or start a search from an image. The repository includes six GLB assets for interactive product and storefront views.",
        ],
        [
          "Payment",
          "Cash on delivery creates an order directly. Online purchases move to PayOS and return through a payment status route.",
        ],
        [
          "After checkout",
          "The account view retrieves the order history. An administrator can confirm the order and manage its status.",
        ],
      ]
    : [
        [
          "Plan the day",
          "The assistant combines a destination with weather and location data, then asks Gemini to propose an itinerary.",
        ],
        [
          "Check the map",
          "An approved incident is broadcast to visitors through Socket.IO. The map can update independently of a saved itinerary.",
        ],
        [
          "Request a ride",
          "Selecting a destination hands it to Grab through a deep link. The ride itself is booked in the Grab app.",
        ],
      ];
  return (
    <section className="experiment routes" data-rise>
      <div>
        <span className="eyebrow">
          {isStore ? "Customer journey" : "A day in Đà Nẵng"}
        </span>
        {rows.map(([title], i) => (
          <button
            key={title}
            aria-pressed={active === i}
            onClick={() => select(i)}
          >
            <small>0{i + 1}</small>
            {title}
            <span>↗</span>
          </button>
        ))}
      </div>
      <p aria-live="polite">{rows[active][1]}</p>
    </section>
  );
}

const fixes = [
  [
    "Clipboard",
    "Explicit PNG output and the image/png MIME type let Wayland clients paste the screenshot as an image.",
  ],
  [
    "Kitty colors",
    "Removing a stray comment from the color template stopped the terminal parser from rejecting generated themes.",
  ],
  [
    "Glassy UI",
    "The glass toggle became available in default and minimal settings as well as the dashboard.",
  ],
  [
    "Preset downloads",
    "HTTP errors now stop a download before an error page can be saved as preset data.",
  ],
  [
    "Key bindings",
    "The shortcut sheet scans nested Lua files so custom shortcuts outside the main file appear too.",
  ],
  [
    "Wallpapers",
    "The preview carousel needed to handle a cold thumbnail cache on a new machine.",
  ],
];

function ShellFixes() {
  const [fix, select] = useState(0);
  return (
    <section className="experiment fixes" data-rise>
      <div>
        <span className="eyebrow">Six commits / #250</span>
        <h3>What changed on the desktop?</h3>
        <p aria-live="polite">{fixes[fix][1]}</p>
      </div>
      <div className="fix-list">
        {fixes.map(([name], i) => (
          <button key={name} aria-pressed={i === fix} onClick={() => select(i)}>
            0{i + 1}　{name}
          </button>
        ))}
      </div>
    </section>
  );
}

function Replicas() {
  return (
    <section className="experiment replicas" data-rise>
      <div>
        <span className="eyebrow">CPU per pod / millicores</span>
        <h3>One hot connection.</h3>
        <p>
          With 11 replicas, the autoscaler saw an average of 48%. The busiest
          pod used 353 millicores. Eight others used just one or two each.
        </p>
      </div>
      <div>
        {[353, 136, 11].map((n, i) => (
          <div className="cpu" key={n}>
            <span>Pod 0{i + 1}</span>
            <i style={{ width: (n / 353) * 100 + "%" }} />
            <b>{n}m</b>
          </div>
        ))}
        <div className="cpu">
          <span>Other 8</span>
          <i style={{ width: "0.5%" }} />
          <b>1–2m</b>
        </div>
      </div>
    </section>
  );
}

function Freshness() {
  const [age, setAge] = useState(119);
  return (
    <section className="experiment freshness" data-rise>
      <div>
        <span className="eyebrow">Recording rules / Interactive example</span>
        <h3>Can the dashboard trust this sample?</h3>
        <p>
          Six checks apply a strict age limit to the source telemetry. Move the
          slider across 120 seconds to see when the dashboard should stop
          showing the value.
        </p>
      </div>
      <div>
        <strong>{age}s</strong>
        <output>{age < 120 ? "Recent sample" : "Stale · hide value"}</output>
        <input
          type="range"
          aria-label="Sample age in seconds"
          min="0"
          max="240"
          value={age}
          onChange={(e) => setAge(+e.target.value)}
        />
      </div>
    </section>
  );
}

export function ProjectInteraction({ id }: { id: string }) {
  switch (id) {
    case "cloud-native-self-healing":
      return <Incident />;
    case "ai-image-detection-platform":
      return <Classifiers />;
    case "driveiq":
      return <Playback />;
    case "ai-assistant-da-nang":
      return <Paths isStore={false} />;
    case "keyhub":
      return <Paths isStore />;
    case "tixflow":
      return <Seating />;
    case "instacart-data-warehouse":
      return <Basket />;
    case "nixos-config":
      return <DesktopProfiles />;
    case "end4-pc":
      return <ShellFixes />;
    case "infra-sentinel":
      return <Replicas />;
    case "sentinelops":
      return <Freshness />;
    case "capstone-phase2":
      return (
        <section className="experiment" data-rise>
          <div>
            <span className="eyebrow">26 June / #44</span>
            <h3>Provision the cluster.</h3>
            <p>
              Terraform defines the EKS foundation and the capacity that
              Karpenter can request when workloads no longer fit.
            </p>
          </div>
          <div>
            <span className="eyebrow">30 June / #140</span>
            <h3>Scope the identity.</h3>
            <p>
              The follow-up GitOps change connects the Argo CD repository server
              to an IAM role through its Kubernetes service account.
            </p>
          </div>
        </section>
      );
    case "budgetbot-aws":
      return (
        <section className="experiment" data-rise>
          <div>
            <span className="eyebrow">Synchronous / local</span>
            <h3>Test with five rows.</h3>
            <p>
              The small CSV fixture exercises the local flow without an AWS
              upload. The local file store keeps the setup reproducible.
            </p>
          </div>
          <div>
            <span className="eyebrow">Asynchronous / AWS</span>
            <h3>Upload directly.</h3>
            <p>
              The browser sends the statement to S3. A queue separates the
              transfer from the parser’s work, so the processing step can finish
              later.
            </p>
          </div>
        </section>
      );
    default:
      return <ArchiveInteraction id={id} />;
  }
}
