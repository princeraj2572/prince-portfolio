import Image from "next/image";
import Link from "next/link";
import { Agent } from "@/components/agent";
import { RedactArt, Skyline } from "@/components/art";
import { Avatar } from "@/components/avatar";
import { Brand, Line } from "@/components/icons";
import { Cover, ProjectCard } from "@/components/project";
import { bySlug, projects } from "@/lib/projects";
import { email, github, linkedin, mailto, name, tagline } from "@/lib/site";
import campuscoders from "./shots/campuscoders.webp";
import hagglebot from "./shots/hagglebot.webp";
import sky from "./sky.jpg";
import viosys from "./viosys.webp";

const live = projects.filter((project) => project.site);
const hackathonProjects = projects.filter(({ slug }) => ["chaos-monkey", "qnx-black-box"].includes(slug));

const jobs = [
  {
    role: "Software Development Intern",
    at: "Viosys Consultancy, Ranchi",
    logo: viosys,
    when: "Jun 2026 – Jul 2026",
    did: "Built the React frontend for the Faculty and Library modules of a university ERP, and connected it to REST APIs.",
  },
  {
    role: "Fest website team",
    at: "O P Jindal University",
    when: "Two years",
    did: "Build and run the live Techno-AimbiAtion site: sign-up, teams, payments, QR check-in and staff dashboards.",
  },
  {
    role: "Computer Vision and IoT Engineer",
    at: "ifibvp.in",
    when: "Apr 2024 – Oct 2024",
    did: "Helped build smart glasses that warn visually impaired people about objects and potholes, and tested them in schools for the blind. The team won a grant and incubation support.",
  },
  {
    role: "Open-source fixes",
    at: "GitHub",
    when: "Sep 2026 – Oct 2026",
    did: (
      <>
        Sent a fix for growing memory use in Google’s{" "}
        <a href="https://github.com/google-gemini/genai-processors/pull/172">genai-processors</a>, and one that stops
        websites from controlling the <a href="https://github.com/glzr-io/glazewm/pull/1443">GlazeWM</a> window manager.
        Both are under review.
      </>
    ),
  },
];

const hackathons = {
  "Smart India Hackathon": "Privacy Vision Agent",
  "PayPal AI": "Hagglebot",
  "QNX Global": "QNX Black Box",
  "Remote Control AI": "Chaos Monkey for AI Agents",
  "NCIIPC AI Grand Challenge": "Phishing detection",
};

const skills = {
  Languages: "Python, Java, C/C++, JavaScript, TypeScript, SQL",
  "Generative AI": "LLM APIs (Claude, OpenAI), Ollama, RAG, AI agents, embeddings, pgvector",
  "ML, vision and NLP": "PyTorch, Scikit-learn, YOLO, OpenCV, spaCy",
  "Web development": "React, Next.js, Node.js, FastAPI, REST APIs",
  Databases: "PostgreSQL, MySQL, MongoDB",
  "Tools and cloud": "Git, GitHub, Docker, AWS, Raspberry Pi",
};

function Tile({ slug, sizes }: { slug: string; sizes?: string }) {
  const project = bySlug(slug)!;
  return (
    <Link className="tile" href={`/projects/${slug}`}>
      <div className="tile-art" aria-hidden="true">
        <Cover project={project} sizes={sizes ?? "(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 264px"} />
      </div>
      <h3>{project.title}<Line icon="chevron" /></h3>
      <p>{project.text}</p>
      <p className="tools">{project.tools.join(", ")}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <main>
      <section className="landing">
        <div className="home">
          <p className="pill enter"><i className="dot" />Open to work, graduating 2027</p>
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
              <div className="shot shot-stack" aria-hidden="true">
                <Image src={campuscoders} alt="" sizes="360px" loading="eager" />
                <Image src={hagglebot} alt="" sizes="360px" loading="eager" />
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
          <Link className="mail" href="/projects">See all {projects.length} projects</Link>
        </div>
        <div className="tiles">
          <div className="tiles-side">
            <Tile slug="privacy-vision-agent" />
            <Tile slug="ats-backend" />
          </div>
          <div className="tile-main">
            <Tile slug="smart-glasses" sizes="(max-width: 1000px) 100vw, 600px" />
          </div>
          <div className="tiles-side">
            <Tile slug="independent-journal" />
            <Tile slug="wayfind" />
          </div>
        </div>
      </section>

      <section id="live" className="wrap">
        <div className="head">
          <p className="pill"><i className="dot" />Online now</p>
          <h2>Live <em>projects.</em></h2>
          <p>These are all online, so you can open them and try them.</p>
        </div>
        <div className="projects">
          {live.map((project) => <ProjectCard key={project.slug} project={project} story />)}
        </div>
      </section>

      <section id="agent" className="wrap">
        <div className="head">
          <p className="pill">Privacy Vision Agent</p>
          <h2>How my agent keeps your data <em>private.</em></h2>
          <p>AI browser agents often send the whole page to the cloud. Mine cleans it on your computer first. It’s a working prototype with 358 automated tests.</p>
          <a className="mail" href={`${github}/alpha-x1`}>See the code on GitHub</a>
        </div>
        <Agent />
      </section>

      <section id="hackathons" className="wrap">
        <div className="head">
          <p className="pill">Hackathons</p>
          <h2>Built at <em>hackathons.</em></h2>
          <p>Two more projects from 2026. The code and tests for both are on GitHub.</p>
        </div>
        <div className="projects">
          {hackathonProjects.map((project) => <ProjectCard key={project.slug} project={project} story />)}
        </div>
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
                  <span className="badge" aria-hidden="true">
                    {job.logo ? <Image src={job.logo} alt="" width={28} /> : job.at[0].toUpperCase()}
                  </span>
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
            <dl className="events">
              {Object.entries(hackathons).map(([event, built]) => (
                <div key={event}>
                  <dt>{event}</dt>
                  <dd>{built}</dd>
                </div>
              ))}
            </dl>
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
