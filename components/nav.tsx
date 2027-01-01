"use client";

import Link from "next/link";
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
      <Link href="/#top" className="island-home" aria-label={`${name}, home`}>
        <Avatar />
        <span className="island-name">{name}</span>
      </Link>
      <div className="island-more">
        <div>
          <Link href="/#work">Work</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
          <a href={mailto} className="island-cta">
            <Line icon="mail" />
            Email me
          </a>
        </div>
      </div>
    </nav>
  );
}
