import Image from "next/image";
import { Agent } from "@/components/agent";
import {
  AnswerArt, BoardArt, DiagramArt, GlassesArt, HaggleArt, PapersArt, PortalArt, RankArt, RedactArt, Skyline, TicketArt, WavesBackdrop,
} from "@/components/art";
import { Avatar } from "@/components/avatar";
import { Brand, Line } from "@/components/icons";
import { Nav } from "@/components/nav";
import { email, github, linkedin, mailto, name, tagline } from "@/lib/site";
import sky from "./sky.jpg";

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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="landing">
          <div className="backdrop" aria-hidden="true">
            <WavesBackdrop />
          </div>

          <div className="home">
            <p className="pill enter"><i className="dot" />Graduating 2027</p>
            <h1 className="enter">
              <Avatar />
              {name}.
            </h1>
            <p className="home-tag enter">{tagline}</p>
            <div className="home-cta enter">
              <a className="btn btn-dark" href={mailto}>Get in touch</a>
              <p>There are two sides to my work: AI and web development.</p>
            </div>

            <div className="home-cards enter">
              <a href="#agent" className="home-card">
                <span className="chip">AI</span>
                <h2>AI agents, computer vision and document search.</h2>
                <span className="more">See the privacy agent <Line icon="chevron" /></span>
                <div className="shot art-agent" aria-hidden="true"><RedactArt /></div>
              </a>
              <a href="#live" className="home-card">
                <span className="chip">Development</span>
                <h2>Web apps with Next.js, React and FastAPI.</h2>
                <span className="more">See the apps <Line icon="chevron" /></span>
                <div className="shot shot-pair" aria-hidden="true">
                  <div className="art-fest"><TicketArt /></div>
                  <div className="art-search"><AnswerArt /></div>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="wrap">
          <div className="head">
            <p className="pill">Work</p>
            <h2>What I have <em>built.</em></h2>
            <p>Computer vision, AI agents and full web apps.</p>
          </div>
          <div className="tiles">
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
          <div className="tiles-side">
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
          </div>
        </section>

        <section id="live" className="wrap">
          <div className="head">
            <p className="pill"><i className="dot" />Online now</p>
            <h2>Live <em>projects.</em></h2>
            <p>These are all online, so you can open them and try them.</p>
          </div>
          <div className="tiles-live">
            <Tile
              art="art-board"
              title="CampusCoders"
              text="Ranks my department on LeetCode, Codeforces, CodeChef and GitHub"
              href="https://campus-coder-tau.vercel.app"
            >
              <BoardArt />
            </Tile>
            <Tile
              art="art-diagram"
              title="System Design Visualizer"
              text="Draw a backend architecture and check it for mistakes"
              href="https://system-design-visualizer-tbfv.vercel.app"
            >
              <DiagramArt />
            </Tile>
            <Tile
              art="art-haggle"
              title="Hagglebot"
              text="Haggles with simulated sellers and avoids scams. Can take a minute to wake up"
              href="https://hagglebot-eanj.onrender.com"
            >
              <HaggleArt />
            </Tile>
            <Tile
              art="art-portal"
              title="CDC Placement Portal"
              text="College placements in one place, with demo logins for seven roles"
              href="https://cdc-placement.vercel.app"
            >
              <PortalArt />
            </Tile>
            <Tile
              art="art-papers-cs"
              title="GATE CS papers"
              text="Every official paper from 2012 to 2026, with answer keys"
              href="https://gatepyq-ten.vercel.app/"
            >
              <PapersArt subject="CS" />
            </Tile>
            <Tile
              art="art-papers-ee"
              title="GATE EE papers"
              text="The same collection for Electrical Engineering"
              href="https://gatepqy-ee.vercel.app"
            >
              <PapersArt subject="EE" />
            </Tile>
          </div>
        </section>

        <section id="agent" className="wrap">
          <div className="head">
            <p className="pill">Privacy Vision Agent</p>
            <h2>How my agent keeps your data <em>private.</em></h2>
            <p>AI browser agents often send the whole page to the cloud. Mine cleans it on your computer first.</p>
            <a className="mail" href={`${github}/alpha-x1`}>See the code on GitHub</a>
          </div>
          <Agent />
        </section>

        <section id="about" className="wrap">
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

        <section id="contact" className="wrap contact">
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
