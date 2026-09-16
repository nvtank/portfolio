import Image from "next/image";
import { skillStations } from "@/content/site";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { MotionCard } from "@/components/motion/MotionCard";

const services = [
  {
    src: "/aws/eks.svg",
    name: "Amazon EKS",
    discipline: "ARCHITECT",
    angle: -10,
    offset: -18,
  },
  {
    src: "/aws/iam.svg",
    name: "AWS IAM",
    discipline: "AUTOMATE",
    angle: 8,
    offset: 28,
  },
  {
    src: "/aws/ec2.svg",
    name: "Amazon EC2",
    discipline: "BUILD",
    angle: -8,
    offset: -24,
  },
  {
    src: "/aws/dynamodb.svg",
    name: "Amazon DynamoDB",
    discipline: "CONNECT",
    angle: 11,
    offset: 20,
  },
] as const;

export function AwsAtlas() {
  return (
    <section className="aws-atlas" id="skills" aria-labelledby="skills-title">
      <div className="aws-atlas-viewport">
        <header className="aws-atlas-topline micro">
          <span>(03) / THE CLOUD ATLAS</span>
          <span>FOUR CONNECTED DISCIPLINES</span>
          <span className="aws-atlas-reading" aria-hidden="true">
            <i />
          </span>
        </header>
        <div className="aws-atlas-track">
          <div className="aws-atlas-intro">
            <Image
              className="aws-atlas-wordmark"
              src="/aws/cloud.svg"
              alt="Amazon Web Services"
              width={106}
              height={64}
            />
            <AnimatedText
              id="skills-title"
              text={"Cloud.\nIn flow."}
              effect="lines"
            />
            <p>
              Architecture.
              <br />
              Automation.
              <br />
              Everything in between.
            </p>
            <span className="micro aws-atlas-hint">
              SCROLL TO EXPLORE THE STACK →
            </span>
            <svg
              className="aws-intro-route"
              viewBox="0 0 420 180"
              aria-hidden="true"
            >
              <path d="M5 140h130V40h160v100h120" />
              <circle cx="135" cy="140" r="6" />
              <circle cx="295" cy="40" r="6" />
            </svg>
          </div>
          {skillStations.map((station, i) => {
            const service = services[i];
            return (
              <div
                className={`aws-atlas-slot aws-atlas-slot-${i}`}
                key={station.id}
                style={
                  {
                    "--card-angle": `${service.angle}deg`,
                    "--card-offset": `${service.offset}px`,
                  } as React.CSSProperties
                }
              >
                <div
                  className="aws-card-motion"
                  data-angle={service.angle}
                  data-offset={service.offset}
                >
                  <MotionCard className="aws-pointer-card" strength={14}>
                    <article
                      className={`aws-skill-card aws-skill-card-${i}`}
                      aria-labelledby={`aws-skill-${station.id}`}
                    >
                      <div className="aws-card-eyeline micro">
                        <span>0{i + 1} / 04</span>
                        <span>{service.discipline}</span>
                      </div>
                      <div className="aws-card-visual">
                        <span className="aws-card-serial" aria-hidden="true">
                          0{i + 1}
                        </span>
                        <svg
                          viewBox="0 0 400 160"
                          className="aws-card-wiring"
                          aria-hidden="true"
                        >
                          <path d="M10 115h100V45h120v70h150" />
                          <circle cx="110" cy="115" r="5" />
                          <circle cx="230" cy="45" r="5" />
                        </svg>
                        <div className="aws-logo-float">
                          <Image
                            src={service.src}
                            alt={`${service.name} service logo`}
                            loading="eager"
                            width={112}
                            height={112}
                          />
                          <span>{service.name}</span>
                        </div>
                      </div>
                      <div className="aws-card-copy">
                        <h3 id={`aws-skill-${station.id}`}>
                          {station.title.replace(" / ", " /\n")}
                        </h3>
                        <p>{station.metaphor}</p>
                      </div>
                      <div className="aws-card-skills">
                        {station.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </article>
                  </MotionCard>
                </div>
              </div>
            );
          })}
          <div className="aws-atlas-end" aria-hidden="true">
            <span>
              CODE.
              <br />
              CLOUD.
              <br />
              CONTINUE.
            </span>
          </div>
        </div>
        <div className="aws-atlas-floor" aria-hidden="true" />
        <footer className="aws-atlas-bottomline micro">
          <span>AWS / FULL-STACK / DATA</span>
          <span>BUILT TO OPERATE. BUILT TO EVOLVE.</span>
        </footer>
      </div>
    </section>
  );
}
