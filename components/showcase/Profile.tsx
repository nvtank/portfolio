import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import {
  profile,
  saa,
  awards,
  focusTracks,
  aboutChapters,
  principles,
  skillStations,
} from "@/content/site";
import { career, gallery } from "@/content/gallery";
import { Contributions } from "./OpenSource";

function BioLinks() {
  return (
    <div className="bio-links label">
      <a href={profile.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href={profile.facebook} target="_blank" rel="noreferrer">
        Facebook
      </a>
      <a href={"mailto:" + profile.email}>Email</a>
    </div>
  );
}
function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <i
          key={i}
          style={{
            transform:
              "rotate(" +
              i * 16 +
              "deg) scale(" +
              (1 - i * 0.003) +
              "," +
              (0.9 + i * 0.008) +
              ")",
          }}
        />
      ))}
    </div>
  );
}
export function Personal({ contact = false }: { contact?: boolean }) {
  const [status, setStatus] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied ✓");
    } catch {
      setStatus("Select the address to copy");
    }
  }
  return (
    <section className="personal" aria-label={contact ? "Contact" : "Profile"}>
      <Orbit />
      {contact ? (
        <div className="bio contact-info">
          <p>
            Based in Da Nang, Viet Nam.
            <br />
            Open to collaboration.
          </p>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email}
          </a>
          <button className="label" onClick={copy} aria-live="polite">
            {status}
          </button>
          <BioLinks />
        </div>
      ) : (
        <div className="bio">
          <Image
            src="/portrait.webp"
            alt="Portrait of Nguyen Van Tuan Anh"
            width={76}
            height={76}
            unoptimized
          />
          <p>
            I’m Nguyen Van Tuan Anh, a Cloud/DevOps Engineer at Xbrain in Da
            Nang, Viet Nam. I run Kubernetes on AWS and automate service
            recovery.
          </p>
          <a className="saa-link" href="#awards">
            {saa.title}
          </a>
          <div className="bio-links secondary label">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#awards">6 awards</a>
            <a href="#field-notes">Photos</a>
          </div>
          <BioLinks />
        </div>
      )}
    </section>
  );
}

function Lightbox({ index, close }: { index: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(index);
  const [zoom, setZoom] = useState(1);
  const photo = gallery[at];
  function next(step: number) {
    setAt((i) => (i + step + gallery.length) % gallery.length);
    setZoom(1);
  }
  useLayoutEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement;
    el.showModal();
    return () => {
      el.close();
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label="Photo archive"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowRight") next(1);
        if (e.key === "ArrowLeft") next(-1);
      }}
    >
      <button
        className="case-close disk"
        onClick={close}
        aria-label="Close photo"
      >
        ×
      </button>
      <div className="zoom-area">
        <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            unoptimized
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
      <div className="photo-bar">
        <button onClick={() => next(-1)} aria-label="Previous photo">
          ←
        </button>
        <span>{photo.title}</span>
        <input
          type="range"
          aria-label="Photo zoom"
          min="1"
          max="3"
          step=".1"
          value={zoom}
          onChange={(e) => setZoom(+e.target.value)}
        />
        <button onClick={() => next(1)} aria-label="Next photo">
          →
        </button>
      </div>
    </dialog>
  );
}
export type InfoView =
  | "contributions"
  | "experience"
  | "skills"
  | "awards"
  | "field-notes"
  | "film";
const tabs = {
  contributions: "Contributions",
  experience: "Experience",
  skills: "Skills",
  awards: "Recognition",
  "field-notes": "Photographs",
  film: "Project film",
};
export function Notebook({ view }: { view: InfoView }) {
  const [photo, setPhoto] = useState<number | null>(null);
  return (
    <section className="notebook" aria-label={tabs[view]}>
      <nav className="label">
        {Object.entries(tabs).map(([key, name]) => (
          <a
            key={key}
            href={"#" + key}
            aria-current={view === key ? "page" : undefined}
          >
            {name}
          </a>
        ))}
      </nav>
      <h2>{tabs[view]}</h2>
      {(view === "skills" || view === "awards") && (
        <section
          className="certificate"
          aria-label="Professional certification"
        >
          <small className="label">Certification · Amazon Web Services</small>
          <h3>{saa.title}</h3>
          <a href={saa.href} rel="noreferrer" target="_blank">
            About the SAA certification ↗
          </a>
        </section>
      )}
      {view === "awards" && <h3>Awards</h3>}
      {view === "contributions" && <Contributions />}
      {view === "experience" && (
        <>
          {career.map((item) => (
            <article key={item.id}>
              <small className="label">
                {item.period} · {item.mode}
              </small>
              <h3>
                {item.role} at {item.company}
              </h3>
              <p>{item.body}</p>
              {item.points.length > 0 && (
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
          <article>
            <small className="label">2023 – 2027 · Education</small>
            <h3>{aboutChapters[1].title}</h3>
            <p>{aboutChapters[1].body}</p>
            <p>Vice Head of VKU Skills Club, 2024–2025.</p>
          </article>
        </>
      )}
      {view === "skills" && (
        <>
          {skillStations.map((item) => (
            <article key={item.id}>
              <h3>{item.title}</h3>
              {item.id === "cloud" && (
                <div className="cloud-services">
                  {Object.entries({
                    eks: "Amazon EKS",
                    iam: "AWS IAM",
                    ec2: "Amazon EC2",
                    dynamodb: "Amazon DynamoDB",
                  }).map(([key, name]) => (
                    <Image
                      key={key}
                      src={"/aws/" + key + ".svg"}
                      alt={name + " service logo"}
                      width={40}
                      height={40}
                      unoptimized
                    />
                  ))}
                </div>
              )}
              <p>{item.skills.join(" · ")}</p>
            </article>
          ))}
          <h3>Approach</h3>
          {focusTracks.map((item) => (
            <details key={item.id}>
              <summary>{item.title}</summary>
              <p>{item.summary}</p>
              <ul>
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </details>
          ))}
          {principles.map((item) => (
            <details key={item.id}>
              <summary>{item.title}</summary>
              <p>{item.body}</p>
            </details>
          ))}
        </>
      )}
      {view === "awards" &&
        [...awards].reverse().map((item) => (
          <article key={item.id}>
            <small className="label">{item.year}</small>
            <h3>{item.title}</h3>
            <p>{item.level}</p>
          </article>
        ))}
      {view === "field-notes" && (
        <div className="photos">
          {gallery.map((item, i) => (
            <button key={item.src} onClick={() => setPhoto(i)}>
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={400}
                unoptimized
              />
              <span>{item.title}</span>
              <small className="label">{item.year}</small>
            </button>
          ))}
        </div>
      )}
      {view === "film" && (
        <video
          src="/films/repository-studies.mp4"
          controls
          muted
          playsInline
          aria-label="Six repository studies"
        />
      )}
      {photo !== null && (
        <Lightbox index={photo} close={() => setPhoto(null)} />
      )}
    </section>
  );
}
