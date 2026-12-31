"use client";

import { useEffect, useState } from "react";
import { mailto, name } from "@/lib/site";
import { Avatar } from "./avatar";
import { Line } from "./icons";

export function Nav() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 120);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav className="island" data-compact={compact} aria-label="Main">
      <a href="#top" className="island-home" aria-label={`${name}, back to top`}>
        <Avatar />
        <span className="island-name">{name}</span>
      </a>
      <div className="island-more">
        <div>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href={mailto} className="island-cta">
            <Line icon="mail" />
            Email me
          </a>
        </div>
      </div>
    </nav>
  );
}
