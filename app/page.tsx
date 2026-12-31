import Link from "next/link";
import { AnswerArt, NetworkBackdrop, RedactArt, TicketArt } from "@/components/art";
import { Avatar } from "@/components/avatar";
import { Brand, Line } from "@/components/icons";
import { Nav } from "@/components/nav";
import { email, github, linkedin, mailto, name, tagline } from "@/lib/site";

export default function Home() {
  return (
    <div className="home">
      <div className="backdrop" aria-hidden="true">
        <NetworkBackdrop />
      </div>

      <Nav />

      <main>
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
          <Link href="/work#agent" className="home-card">
            <span className="chip">AI</span>
            <h2>AI agents, computer vision and document search.</h2>
            <span className="more">See the privacy agent <Line icon="chevron" /></span>
            <div className="shot art-agent" aria-hidden="true"><RedactArt /></div>
          </Link>
          <Link href="/work#web" className="home-card">
            <span className="chip">Development</span>
            <h2>Web apps with Next.js, React and FastAPI.</h2>
            <span className="more">See the apps <Line icon="chevron" /></span>
            <div className="shot shot-pair" aria-hidden="true">
              <div className="art-fest"><TicketArt /></div>
              <div className="art-search"><AnswerArt /></div>
            </div>
          </Link>
        </div>
      </main>

      <footer className="home-foot">
        <a href={mailto}>{email}</a>
        <a className="icon-dot" href={linkedin} aria-label="LinkedIn"><Brand icon="linkedin" /></a>
        <a className="icon-dot" href={github} aria-label="GitHub"><Brand icon="github" /></a>
      </footer>
    </div>
  );
}
