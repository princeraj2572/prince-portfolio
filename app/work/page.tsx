import type { Metadata } from "next";
import Image from "next/image";
import { Agent } from "@/components/agent";
import { AnswerArt, GlassesArt, RankArt, RedactArt, Skyline, TicketArt } from "@/components/art";
import { Avatar } from "@/components/avatar";
import { Brand, Line } from "@/components/icons";
import { Nav } from "@/components/nav";
import { email, github, linkedin, mailto, name, tagline } from "@/lib/site";
import sky from "../sky.jpg";

export const metadata: Metadata = { title: "Work" };

const jobs = [
  {
    role: "Software Development Intern",
    at: "Viosys Consultancy, Ranchi",
    when: "Jun 2026 – Jul 2026",
    did: "Built the React frontend for the Faculty and Library modules of a university ERP, and connected it to REST APIs.",
  },
  {
    role: "Fest website team",
    at: "O P Jindal University",
    when: "Two years",
    did: "Work on the live site for the Techno-AimbiAtion fest. After load testing, database fixes raised throughput from 71 to 131 requests per second.",
  },
  {
    role: "Computer Vision and IoT Engineer",
    at: "ifibvp.in",
    when: "Apr 2024 – Oct 2024",
    did: "Helped build smart glasses that warn visually challenged people about objects and potholes, and tested them in schools for the blind. The team won a grant and incubation support.",
  },
];

const hackathons = ["Smart India Hackathon", "NCIIPC AI Grand Challenge", "QNX Global", "PayPal AI", "Remote Control AI"];

const skills = {
  Languages: "Python, Java, C/C++, JavaScript, TypeScript, SQL",
  "Generative AI": "LLM APIs (Claude, OpenAI), Ollama, RAG, AI agents, embeddings, pgvector",
  "ML, vision and NLP": "PyTorch, Scikit-learn, YOLO, OpenCV, spaCy",
  "Web development": "React, Next.js, Node.js, FastAPI, REST APIs",
  Databases: "PostgreSQL, MySQL, MongoDB",
  "Tools and cloud": "Git, GitHub, Docker, AWS, Raspberry Pi",
};

type TileProps = { art: string; title: string; text: string; href?: string; children: React.ReactNode };

function Tile({ art, title, text, href, children }: TileProps) {
  const Tag = href ? "a" : "article";
  return (
    <Tag className="tile" href={href}>
      <div className={`tile-art ${art}`} aria-hidden="true">{children}</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </Tag>
  );
}

export default function Work() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <section className="hero">
          <p className="pill enter"><i className="dot" />Graduating 2027</p>
          <h1 className="enter">
            <Avatar />
            AI developer who builds the whole <em>app.</em>
          </h1>
          <p className="lede enter">
            I work on computer vision, NLP and AI agents in Python. I also build the web apps around them with React and Next.js.
          </p>
          <div className="actions enter">
            <a className="btn btn-dark" href="#work">See my work</a>
            <a className="btn btn-line" href={mailto}>Email me</a>
          </div>
        </section>

        <section id="work" className="tiles" aria-label="Work">
          <div className="tiles-side">
            <Tile art="art-glasses" title="Smart glasses" text="Spots objects and potholes for visually challenged people, 2024">
              <GlassesArt />
            </Tile>
            <Tile art="art-rank" title="ATS backend" text="Ranks resumes against a job description with spaCy">
              <RankArt />
            </Tile>
          </div>
          <div className="tile-main">
            <Tile
              art="art-agent"
              title="Privacy Vision Agent"
              text="Chrome extension that hides private data from AI agents, Smart India Hackathon 2026"
              href="#agent"
            >
              <RedactArt />
            </Tile>
          </div>
          <div className="tiles-side" id="web">
            <Tile
              art="art-fest"
              title="Techno-AimbiAtion Fest 2027"
              text="Live site with teams, payments and QR check-in"
              href="https://technoaimbiation.opju.ac.in/"
            >
              <TicketArt />
            </Tile>
            <Tile
              art="art-search"
              title="Wayfind"
              text="Answers questions from your documents and cites the source"
              href={`${github}/Wayfind`}
            >
              <AnswerArt />
            </Tile>
          </div>
        </section>

        <section id="agent">
          <div className="head">
            <p className="pill">Privacy Vision Agent</p>
            <h2>How my agent keeps your data <em>private.</em></h2>
            <p>AI browser agents often send the whole page to the cloud. Mine cleans it on your computer first.</p>
            <a className="mail" href={`${github}/alpha-x1`}>See the code on GitHub</a>
          </div>
          <Agent />
        </section>

        <section id="about">
          <div className="head">
            <p className="pill">About</p>
            <h2>About <em>me</em></h2>
            <p>I like taking an AI idea all the way to something people can use.</p>
          </div>

          <div className="bento">
            <div className="card card-jobs">
              <h3 className="chip">My experience</h3>
              <ol>
                {jobs.map((job) => (
                  <li key={job.at}>
                    <span className="badge" aria-hidden="true">{job.at[0].toUpperCase()}</span>
                    <div>
                      <h4>{job.role}</h4>
                      <p>{job.at}<br />{job.when}</p>
                      <p>{job.did}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card">
              <h3 className="chip">Currently</h3>
              <p className="note tilt-l"><i />In my final year, and looking for an AI/ML or software role.</p>
            </div>

            <div className="card card-edu">
              <h3 className="chip">Education</h3>
              <div className="note-sm tilt-l">
                <p>O P Jindal University, Raigarh</p>
                <h4>B.Tech, Computer Science and Engineering</h4>
                <p>2023 – 2027, CGPA 7.58</p>
              </div>
              <div className="note-sm tilt-r">
                <p>Cisco Networking Academy</p>
                <h4>Introduction to Cybersecurity</h4>
                <p>2024</p>
              </div>
              <h3 className="sub">Hackathons</h3>
              <ul className="chips">
                {hackathons.map((hackathon) => <li key={hackathon}>{hackathon}</li>)}
              </ul>
            </div>

            <div className="card">
              <h3 className="chip">Tools</h3>
              <div className="fan" aria-hidden="true">
                <span style={{ background: "#1f2430" }}><Brand icon="python" /></span>
                <span style={{ background: "#ee4c2c" }}><Brand icon="pytorch" /></span>
                <span style={{ background: "#009688" }}><Brand icon="fastapi" /></span>
                <span style={{ background: "#20232a", color: "#61dafb" }}><Brand icon="react" /></span>
                <span style={{ background: "#1d63ed" }}><Brand icon="docker" /></span>
              </div>
              <p className="cap">Python, PyTorch, FastAPI, React and Docker</p>
            </div>

            <div className="card card-place">
              <div className="place">
                <Image src={sky} alt="" fill sizes="(max-width: 900px) 100vw, 770px" />
                <Skyline />
                <h3 className="chip">Based in</h3>
              </div>
              <p>Ranchi</p>
              <p>Jharkhand, India</p>
            </div>

            <div className="card card-skills">
              <h3 className="chip">Skills</h3>
              <dl>
                {Object.entries(skills).map(([group, list]) => (
                  <div key={group}>
                    <dt>{group}</dt>
                    <dd>{list}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div>
            <p className="pill"><i className="dot" />Graduating 2027</p>
            <h2>Let’s build <em>something.</em></h2>
            <p className="lede">Write to me about AI/ML or software roles, or a project you have in mind.</p>
            <div className="actions">
              <a className="btn btn-dark" href={mailto}>Get in touch</a>
              <a className="btn btn-line" href={linkedin}>LinkedIn</a>
            </div>
            <a className="mail" href={mailto}>or email {email}</a>
          </div>
          <div className="compose" aria-hidden="true">
            <Compose />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <p className="foot-name"><Avatar />{name}</p>
              <p>{tagline}</p>
            </div>
            <ul>
              <li><a href={mailto}>Email</a></li>
              <li><a href={linkedin}>LinkedIn</a></li>
              <li><a href={github}>GitHub</a></li>
            </ul>
          </div>
          <svg className="foot-big" viewBox="0 0 1160 150" aria-hidden="true">
            <text x="0" y="168" textLength="1160" lengthAdjust="spacingAndGlyphs">{name}</text>
          </svg>
        </div>
      </footer>
    </>
  );
}

function Compose() {
  return (
    <>
      <div className="window-bar"><i /><i /><i /><span>New message</span></div>
      <p><span>To</span>{email}</p>
      <p><span>Subject</span>Let’s work together</p>
      <div className="compose-body"><b /><b /><b /></div>
      <div className="compose-foot"><span className="send"><Line icon="send" />Send</span></div>
    </>
  );
}
