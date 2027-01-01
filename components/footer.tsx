import { github, linkedin, mailto, name, tagline } from "@/lib/site";
import { Avatar } from "./avatar";

export function Footer() {
  return (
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
        <svg className="foot-big" viewBox="0 0 1160 166" aria-hidden="true">
          <text x="0" y="182" textLength="1160">{name}</text>
        </svg>
      </div>
    </footer>
  );
}
