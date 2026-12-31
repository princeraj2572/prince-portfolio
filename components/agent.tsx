"use client";

import { useEffect, useRef, useState } from "react";
import { RedactArt, ScanArt, Window } from "./art";

const steps = [
  {
    title: "Scan the page",
    text: "The extension reads the page and takes a screenshot. Form rules, text patterns, OCR, face detection and an object model then look for private data, all on the device.",
    panel: (
      <Window title="Web page">
        <ScanArt />
      </Window>
    ),
  },
  {
    title: "Hide what is private",
    text: "Each value is swapped for a token such as [EMAIL], so the page still makes sense. Private parts of images are blurred or blacked out. If it isn’t sure about something high-risk, it hides it anyway.",
    panel: (
      <Window title="Clean copy">
        <RedactArt />
      </Window>
    ),
  },
  {
    title: "Ask the AI",
    text: "Only the clean copy goes to the model, which picks one next action. It works with Claude, OpenAI or a local model through Ollama.",
    panel: (
      <Window title="AI model">
        <div className="chat">
          <p>The page, with <b>[EMAIL]</b> and <b>[CREDIT_CARD]</b> in place of the real values</p>
          <p>Next action: click “Place order”</p>
          <ul className="chips"><li>Claude</li><li>OpenAI</li><li>Ollama</li></ul>
        </div>
      </Window>
    ),
  },
  {
    title: "Check the action",
    text: "The action is checked on the backend and again in the extension before it runs. Risky ones wait for your approval, and a stop button ends the agent at once.",
    panel: (
      <Window title="Approval">
        <div className="approve">
          <strong>Click “Place order”?</strong>
          <span>Checked on the backend</span>
          <span>Checked in the extension</span>
          <div><b>Stop</b><b>Allow</b></div>
        </div>
      </Window>
    ),
  },
];

export function Agent() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...list.current!.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(items.indexOf(hit.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="walk">
      <ol className="steps" ref={list}>
        {steps.map((step, i) => (
          <li key={step.title} data-active={i === active}>
            <div>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <div className="step-panel" aria-hidden="true">{step.panel}</div>
          </li>
        ))}
      </ol>
      <div className="stage" aria-hidden="true">
        {steps.map((step, i) => (
          <div key={step.title} data-active={i === active}>{step.panel}</div>
        ))}
      </div>
    </div>
  );
}
