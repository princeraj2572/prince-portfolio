import type { StaticImageData } from "next/image";
import apexRush from "@/app/shots/apex-rush.webp";
import apexRush1 from "@/app/shots/apex-rush-1.webp";
import apexRush2 from "@/app/shots/apex-rush-2.webp";
import apexRush3 from "@/app/shots/apex-rush-3.webp";
import apexRush4 from "@/app/shots/apex-rush-4.webp";
import campuscoders from "@/app/shots/campuscoders.webp";
import campuscoders1 from "@/app/shots/campuscoders-1.webp";
import campuscoders2 from "@/app/shots/campuscoders-2.webp";
import chaosMonkey from "@/app/shots/chaos-monkey.webp";
import chaosMonkey1 from "@/app/shots/chaos-monkey-1.webp";
import chaosMonkey2 from "@/app/shots/chaos-monkey-2.webp";
import chess from "@/app/shots/chess.webp";
import chess1 from "@/app/shots/chess-1.webp";
import chess2 from "@/app/shots/chess-2.webp";
import chess3 from "@/app/shots/chess-3.webp";
import chess4 from "@/app/shots/chess-4.webp";
import cinescope from "@/app/shots/cinescope.webp";
import cinescope1 from "@/app/shots/cinescope-1.webp";
import cinescope2 from "@/app/shots/cinescope-2.webp";
import fest from "@/app/shots/fest.webp";
import fest1 from "@/app/shots/fest-1.webp";
import fest2 from "@/app/shots/fest-2.webp";
import fest3 from "@/app/shots/fest-3.webp";
import fest4 from "@/app/shots/fest-4.webp";
import hagglebot from "@/app/shots/hagglebot.webp";
import hagglebot1 from "@/app/shots/hagglebot-1.webp";
import hagglebot2 from "@/app/shots/hagglebot-2.webp";
import journal from "@/app/shots/journal.webp";
import journal1 from "@/app/shots/journal-1.webp";
import journal2 from "@/app/shots/journal-2.webp";
import pawmatch from "@/app/shots/pawmatch.webp";
import pawmatch1 from "@/app/shots/pawmatch-1.webp";
import pawmatch2 from "@/app/shots/pawmatch-2.webp";
import pawmatch3 from "@/app/shots/pawmatch-3.webp";
import pawmatch4 from "@/app/shots/pawmatch-4.webp";
import privacyAgent from "@/app/shots/privacy-agent.webp";
import privacyAgent1 from "@/app/shots/privacy-agent-1.webp";
import privacyAgent2 from "@/app/shots/privacy-agent-2.webp";
import qnxBlackBox from "@/app/shots/qnx-black-box.webp";
import qnxBlackBox1 from "@/app/shots/qnx-black-box-1.webp";
import qnxBlackBox2 from "@/app/shots/qnx-black-box-2.webp";
import readrate from "@/app/shots/readrate.webp";
import readrate1 from "@/app/shots/readrate-1.webp";
import readrate2 from "@/app/shots/readrate-2.webp";
import readrate3 from "@/app/shots/readrate-3.webp";
import readrate4 from "@/app/shots/readrate-4.webp";
import smartGlasses from "@/app/shots/smart-glasses.webp";
import veyra from "@/app/shots/veyra.webp";
import veyra1 from "@/app/shots/veyra-1.webp";
import veyra2 from "@/app/shots/veyra-2.webp";
import veyra3 from "@/app/shots/veyra-3.webp";
import veyra4 from "@/app/shots/veyra-4.webp";
import visualizer from "@/app/shots/visualizer.webp";
import visualizer1 from "@/app/shots/visualizer-1.webp";
import visualizer2 from "@/app/shots/visualizer-2.webp";
import wayfind1 from "@/app/shots/wayfind-1.webp";
import { github } from "./site";

export type Shot = { src: StaticImageData; caption: string };

export type Project = {
  slug: string;
  title: string;
  text: string;
  when: string;
  problem: string;
  solution: string;
  result: string;
  steps: string[];
  tools: string[];
  /** Left out when there is no picture yet; components/project.tsx then uses a drawing. */
  cover?: Shot;
  shots: Shot[];
  site?: string;
  /** Left out when the repo is private. */
  code?: string;
};

export const projects: Project[] = [
  {
    slug: "smart-glasses",
    title: "Smart glasses",
    text: "Detects objects and potholes in under 200 ms, for visually impaired people",
    when: "Apr – Oct 2024",
    problem: "A white cane only finds what it touches. It can’t warn about something further ahead.",
    solution: "Glasses with a small camera that find objects, people and potholes, and warn with a beep or a spoken alert.",
    result: "Alerts in under 200 ms. The team won a grant and incubation support.",
    steps: [
      "The camera on the frame films what is ahead.",
      "A YOLOv5 model on a Raspberry Pi finds objects, people and potholes in the picture.",
      "The wearer hears a beep or a spoken alert.",
      "We tested the glasses in schools for the blind, and improved them after each round.",
    ],
    tools: ["YOLOv5", "Raspberry Pi"],
    cover: { src: smartGlasses, caption: "The glasses in their box, with the camera, earphone and charger. Photo: ifibvp.in" },
    shots: [],
  },
  {
    slug: "privacy-vision-agent",
    title: "Privacy Vision Agent",
    text: "Chrome extension that hides private data from AI agents",
    when: "Sep 2026",
    problem: "AI browser agents often send the whole page to the cloud, including passwords, card numbers and ID numbers.",
    solution: "Finds private data on your own computer and hides it before the AI sees the page.",
    result: "A working prototype with 358 automated tests. If it isn’t sure about something high-risk, it hides it anyway.",
    steps: [
      "The extension reads the page and takes a screenshot.",
      "Five detectors look for private data on the device: form rules, text patterns, OCR, faces and objects.",
      "Text is swapped for tokens such as [EMAIL]. Private parts of the picture are blurred or blacked out.",
      "Only the clean copy goes to Claude, OpenAI or a local model, which picks one next action.",
      "The action is checked twice before it runs, and risky ones wait for your approval.",
    ],
    tools: ["TypeScript", "YOLOv8n", "FastAPI"],
    cover: { src: privacyAgent, caption: "Left: a test checkout page. Right: the only picture the AI gets to see." },
    shots: [
      { src: privacyAgent1, caption: "What it found on a page, and each step before anything is sent." },
      { src: privacyAgent2, caption: "The privacy gate shows what may leave the computer, and how long each step took." },
    ],
    code: `${github}/alpha-x1`,
  },
  {
    slug: "independent-journal",
    title: "Independent Journal",
    text: "Hindi and English news site, with the newsroom tools to run it",
    when: "Dec 2026",
    problem: "A newsroom needs its Hindi stories, its English stories and its whole team in one place.",
    solution: "One app with a public news site in front, and writing, review, scheduling and publishing behind it. Both run on Cloudflare.",
    result: "Tested on a local Cloudflare build, with separate roles for reporters, editors and admins. It isn’t online yet.",
    steps: [
      "A reporter writes a story in Hindi or English and sends it for review.",
      "An editor checks it, then publishes it or picks a time for it.",
      "Breaking news runs in a ticker at the top of the site.",
      "The dashboard shows how many people read each story.",
    ],
    tools: ["Next.js", "Cloudflare Workers", "D1"],
    cover: {
      src: journal,
      caption: "The English front page with sample stories. Photos: Vyacheslav Argenberg (CC BY 4.0) and Satdeep Gill (CC BY-SA 4.0), Wikimedia Commons",
    },
    shots: [
      { src: journal1, caption: "The publisher’s dashboard, with sample data." },
      { src: journal2, caption: "The editorial board, from first idea to published." },
    ],
  },
  {
    slug: "wayfind",
    title: "Wayfind",
    text: "Answers questions from your documents and cites the source",
    when: "Sep – Oct 2026",
    problem: "Answers get lost in company documents, and a chatbot that guesses makes it worse.",
    solution: "Searches your own documents first. Claude then answers only from what was found, with numbered sources.",
    result: "A complete API and web app with 311 frontend tests. If the AI is down, you still get the search results.",
    steps: [
      "You upload Markdown, text, PDF or Word files, or write in the editor.",
      "The text is split into short chunks, and each one is stored as a vector in PostgreSQL.",
      "A question runs two searches: one by meaning and one by keyword.",
      "Reciprocal Rank Fusion merges the two lists and keeps the best five chunks.",
      "Claude answers from those five and cites each one.",
    ],
    tools: ["FastAPI", "pgvector", "Claude", "Next.js"],
    shots: [{ src: wayfind1, caption: "The sign-in and sign-up screens." }],
    code: `${github}/Wayfind`,
  },
  {
    slug: "ats-backend",
    title: "ATS backend",
    text: "Ranks resumes against a job description, in under 10 seconds each",
    when: "Jan 2026",
    problem: "Reading every resume by hand is slow, and two people can judge the same resume differently.",
    solution: "An API that reads resume PDFs, compares them with the job and gives every candidate a score.",
    result: "Handles 50 or more resumes, at under 10 seconds each.",
    steps: [
      "A resume is uploaded as a PDF and its text is cleaned.",
      "Skills, experience and education are pulled out of the text.",
      "Skills count for half of the resume score, experience for 30% and education for 20%.",
      "A quiz adds to the final score. An admin can change how much each part counts.",
      "Candidates are ranked for each job, and every score can be explained.",
    ],
    tools: ["FastAPI", "PostgreSQL", "spaCy"],
    shots: [],
  },
  {
    slug: "techno-fest",
    title: "Techno-AimbiAtion Fest 2027",
    text: "The live site for my university’s annual fest.",
    when: "Sep – Dec 2026",
    problem: "Sign-ups, teams, payments and check-in for 16 events had to work in one place.",
    solution: "Email sign-up, team invites, payment approval, QR check-in and dashboards for five roles.",
    result: "Load tested with 3,000 virtual users. Two database fixes raised throughput from 71 to 131 requests per second.",
    steps: [
      "You sign up with a code sent by email. Mistyped and throwaway addresses are caught first.",
      "You pick your events and invite a team, and each person accepts or declines.",
      "You enter your payment, and an admin approves it.",
      "At the venue, staff scan your QR code to check you in.",
    ],
    tools: ["Next.js", "TypeScript", "MongoDB", "AWS"],
    cover: { src: fest, caption: "The home page." },
    shots: [
      { src: fest1, caption: "All 16 events and 39 competitions." },
      { src: fest2, caption: "An event page, with its dates, place and prize." },
      { src: fest3, caption: "The schedule, drawn like a railway departure board." },
      { src: fest4, caption: "Sign-up with an email code." },
    ],
    site: "https://technoaimbiation.opju.ac.in/",
    code: `${github}/techno27`,
  },
  {
    slug: "campuscoders",
    title: "CampusCoders",
    text: "Ranks my department on LeetCode, Codeforces, CodeChef and GitHub.",
    when: "Oct 2026",
    problem: "Everyone’s scores sit on four different sites, so there was no shared ranking.",
    solution: "Looks for old scores every 5 minutes and refreshes them, so nobody types in numbers.",
    result: "21 students on the board so far, and 237 automated tests.",
    steps: [
      "Students sign in with Google and add their usernames. Each one is checked on its own platform.",
      "Every 5 minutes, a Cloudflare Worker asks the site to refresh.",
      "Scores more than 3 hours old are fetched again, three accounts at a time.",
      "If a platform doesn’t answer, the wait before the next try gets longer.",
      "The boards rank everyone on problems solved, contests and GitHub.",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "Cloudflare Workers"],
    cover: { src: campuscoders, caption: "The home page. Names are blurred for privacy." },
    shots: [
      { src: campuscoders1, caption: "The free learning roadmap." },
      { src: campuscoders2, caption: "A guide to choosing between job roles." },
    ],
    site: "https://campus-coder-tau.vercel.app",
    code: `${github}/CampusCoder`,
  },
  {
    slug: "system-design-visualizer",
    title: "System Design Visualizer",
    text: "Draw a backend architecture and check it for mistakes.",
    when: "Apr – Oct 2026",
    problem: "A normal drawing tool can’t tell you that a design has a mistake.",
    solution: "Checks each connection against what is allowed, and finds loops with a depth-first search.",
    result: "77 components, including AWS, Azure and Google Cloud, with export to PNG, JSON and Mermaid.",
    steps: [
      "Drag parts such as a load balancer, cache or database onto the canvas, and connect them.",
      "Press Validate to check every connection against a table of allowed ones.",
      "Problems show up in a list and as badges on the parts.",
      "Write notes beside the drawing, or let auto layout tidy it up.",
      "Drawings are saved in your browser, so you don’t need an account.",
    ],
    tools: ["Next.js", "TypeScript", "React Flow", "Zustand"],
    cover: { src: visualizer, caption: "A small photo app, drawn on the canvas." },
    shots: [
      { src: visualizer1, caption: "Validate finds a loop, an unused cache and a client talking straight to the database." },
      { src: visualizer2, caption: "Notes on the left, drawing on the right." },
    ],
    site: "https://system-design-visualizer-tbfv.vercel.app",
    code: `${github}/System-Design-Visualizer`,
  },
  {
    slug: "hagglebot",
    title: "Hagglebot",
    text: "Haggles with many simulated sellers at once. The site can take a minute to wake up.",
    when: "Oct – Nov 2026",
    problem: "A shopping agent can be talked into overspending, or fall for a scam.",
    solution: "Code sets every price, so no seller’s message can raise the budget. Each message is also checked for scams.",
    result: "In 200 simulated negotiations, none went over budget and none closed with a scam.",
    steps: [
      "You say what you want and the most you will pay.",
      "It talks to every seller at the same time, in a patient, balanced or quick style.",
      "Each reply is checked for scams and hidden instructions.",
      "Plain code then decides whether to offer, accept or walk away.",
      "You get the best deal to approve. No real money moves.",
    ],
    tools: ["Next.js", "TypeScript", "SQLite"],
    cover: { src: hagglebot, caption: "The home page." },
    shots: [
      { src: hagglebot1, caption: "A deal $45 under budget." },
      { src: hagglebot2, caption: "A seller adds a fee at the end, so it walks away." },
    ],
    site: "https://hagglebot-eanj.onrender.com",
    code: `${github}/Hagglebot`,
  },
  {
    slug: "chaos-monkey",
    title: "Chaos Monkey for AI Agents",
    text: "Breaks an AI agent’s tools on purpose, to see if it notices.",
    when: "Oct – Nov 2026",
    problem: "When a tool returns bad data, the worst result isn’t a crash. It’s a confident wrong answer.",
    solution: "Adds one fault per run, such as an error, old numbers or a hidden instruction, and compares the answer with a clean run.",
    result: "A local Llama 3.2 agent failed silently or was hijacked in 12 of 18 faulty runs.",
    steps: [
      "A clean run shows that the agent can solve the task.",
      "Then one tool result is changed, and the agent isn’t told.",
      "There are seven faults, from an empty reply to a hidden instruction.",
      "A judge compares the answer with the facts, and checks if the agent noticed.",
      "The report shows each run as a square that opens the full trace.",
    ],
    tools: ["Python", "Ollama", "OpenAI API", "Claude API"],
    cover: { src: chaosMonkey, caption: "The result for a local Llama 3.2 model." },
    shots: [
      { src: chaosMonkey1, caption: "A sample report. These agents are scripted stand-ins, not real models." },
      { src: chaosMonkey2, caption: "One run, opened up. A number was changed, and the agent repeated it." },
    ],
    code: `${github}/Chaos-Monkey-for-AI-Agents-`,
  },
  {
    slug: "qnx-black-box",
    title: "QNX Black Box",
    text: "A flight recorder for real-time systems.",
    when: "Nov 2026",
    problem: "In cars and medical devices, work must finish on time. When it’s late, the reason is buried in thousands of events.",
    solution: "Reads the system’s trace, finds each late job and explains the cause in plain English.",
    result: "Explained 10 missed deadlines in a trace recorded on QNX 8.0, and named the setting that fixes them.",
    steps: [
      "It records a trace from a QNX machine over SSH.",
      "Thousands of raw events become a few simple ones, such as run, block, send and reply.",
      "It finds each job that finished after its deadline.",
      "It looks for the cause, such as a less important thread holding a lock.",
      "The answer comes as plain sentences with a timeline.",
    ],
    tools: ["Python", "C", "QNX 8.0"],
    cover: { src: qnxBlackBox, caption: "The report, with the causes first." },
    shots: [
      { src: qnxBlackBox1, caption: "Each late job gets its own timeline." },
      { src: qnxBlackBox2, caption: "The events around one missed deadline." },
    ],
    code: `${github}/QNX-Black-Box`,
  },
  {
    slug: "chess",
    title: "Chess",
    text: "Live chess for two players, or against the computer.",
    when: "Mar – Jun 2026",
    problem: "If the browser decides the rules, a player can change it to stop their clock or move twice.",
    solution: "The server checks every move and runs both clocks. The browser can only ask.",
    result: "Chat, rematches, draw offers and a step back through every move, with 174 passing tests.",
    steps: [
      "You pick a time and meet the next player who picked the same, or send a friend a link.",
      "The server checks each move, then sends it to both players.",
      "If your connection drops, you have 60 seconds to come back to the same game.",
      "Anyone with the watch link can follow the game live.",
      "If nobody is around, the computer plays at three levels.",
    ],
    tools: ["TypeScript", "React", "Node.js", "WebSockets"],
    cover: { src: chess, caption: "A famous game from 1858, replayed here for the picture." },
    shots: [
      { src: chess1, caption: "Pick a time, a friend or the computer." },
      { src: chess2, caption: "Someone else, watching the same game." },
      { src: chess3, caption: "The game ends in checkmate." },
      { src: chess4, caption: "The other player, on a phone-sized screen." },
    ],
  },
  {
    slug: "readrate",
    title: "ReadRate",
    text: "Rate books and see your year of reading as a shelf.",
    when: "Dec 2026",
    problem: "A plain list of finished books doesn’t show much, and most suggestions don’t say why they were picked.",
    solution: "Every finished book becomes a spine on a shelf, and every suggestion gives its reason.",
    result: "91 books to start with, in ten genres, and rankings that a single 5-star rating can’t win.",
    steps: [
      "You rate a book from one to five stars, with a review if you like.",
      "Finished books stand on your shelf. Thicker means more pages, and taller means a higher rating.",
      "Suggestions look at readers like you, the genres you like and the book’s score.",
      "Every book starts with ten votes of 3.5, so one rating can’t push it to the top.",
    ],
    tools: ["Java", "Spring Boot", "MySQL"],
    cover: { src: readrate, caption: "A year of reading. The readers and reviews are made up. Covers: Open Library" },
    shots: [
      { src: readrate1, caption: "The catalogue." },
      { src: readrate2, caption: "A book’s page, with its ratings and reviews." },
      { src: readrate3, caption: "Reading lists, private or shared by link." },
      { src: readrate4, caption: "The ranking for one genre." },
    ],
    code: `${github}/ReadRate`,
  },
  {
    slug: "pawmatch",
    title: "PawMatch",
    text: "Finds friends for your dog or cat, then opens a chat.",
    when: "Dec 2026",
    problem: "Two friendly pets can still be a bad match, and owners only find out when they meet.",
    solution: "Scores how well two pets should get along from their breed and temperament, and shows the best fits first.",
    result: "Matches and chat arrive live, and messages missed during a dropped connection load afterwards.",
    steps: [
      "You describe your pet with a few sliders, and it gets a portrait drawn from them.",
      "Each pair gets a score out of 100, with the reasons beside it.",
      "You like or pass by swiping, clicking or using the arrow keys.",
      "When both sides like each other, a live chat opens.",
      "Blocking an owner ends the chat and hides your pets from each other.",
    ],
    tools: ["Java", "Spring Boot", "MySQL", "React"],
    cover: { src: pawmatch, caption: "A score of 90, with the reasons. The pets and owners are made up." },
    shots: [
      { src: pawmatch1, caption: "Both sides said yes." },
      { src: pawmatch2, caption: "Two owners plan a walk." },
      { src: pawmatch3, caption: "The portrait changes with the sliders." },
      { src: pawmatch4, caption: "The same app on a phone." },
    ],
    code: `${github}/-PawMatch`,
  },
  {
    slug: "cinescope",
    title: "CineScope",
    text: "Review films, keep a watchlist and follow other reviewers.",
    when: "Mar 2026",
    problem: "Reviews, watchlists and what your friends think are often spread over different apps.",
    solution: "One site for reviews, lists, follows, badges and an activity feed, on live film data.",
    result: "A 16-table database with its own access rules, so a bug in a page can’t show someone’s private list.",
    steps: [
      "Film pages load their details from TMDB, so they are always current.",
      "You sign up, write reviews and mark spoilers.",
      "You keep a watchlist, and collections that are public or private.",
      "You follow people and see what they review.",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "TMDB API"],
    cover: { src: cinescope, caption: "The home page. Film data and posters come from TMDB." },
    shots: [
      { src: cinescope1, caption: "Upcoming and popular films." },
      { src: cinescope2, caption: "Most reviewed and top rated." },
    ],
    code: `${github}/movie-review`,
  },
  {
    slug: "apex-rush",
    title: "Apex Rush 2027",
    text: "A 3D landing page where scrolling drives a car around a track.",
    when: "Oct 2026",
    problem: "Many 3D sites show nothing to read until everything has loaded.",
    solution: "The text loads first and the 3D track after it. People who ask for less motion get still pictures.",
    result: "74 unit tests, and all the 3D models together are about 177 KB.",
    steps: [
      "The track is built from tiles, and a check confirms that the loop closes.",
      "Scrolling gives one number from 0 to 1.",
      "One function turns that number into the camera, the car and the sky.",
      "In drive mode, you steer the car yourself with the keyboard or by touch.",
    ],
    tools: ["TypeScript", "three.js", "GSAP", "Vite"],
    cover: { src: apexRush, caption: "The start line. The event is invented, and the 3D models come from Kenney’s free Racing Kit." },
    shots: [
      { src: apexRush1, caption: "The whole track from above." },
      { src: apexRush2, caption: "The long straight." },
      { src: apexRush3, caption: "Four teams, one car model in four colours." },
      { src: apexRush4, caption: "The end of the lap." },
    ],
    code: `${github}/f1-racing`,
  },
  {
    slug: "veyra",
    title: "Veyra",
    text: "A 3D perfume page with a glass bottle that changes as you scroll.",
    when: "Oct 2026",
    problem: "A bought 3D model of a bottle is heavy to download and comes with a licence.",
    solution: "The bottle is made in code from one curve, so there is no model to download.",
    result: "31 unit tests, and still pictures for people who ask for less motion.",
    steps: [
      "A hand-written outline is spun around its axis to make the bottle.",
      "Scrolling moves one number, which sets the rotation, camera, light and colours.",
      "The glass bends the light, and the liquid is a second shape inside it.",
      "If the page runs slowly, it switches to simpler glass by itself.",
    ],
    tools: ["TypeScript", "three.js", "GSAP", "Vite"],
    cover: { src: veyra, caption: "The opening. The brand is invented." },
    shots: [
      { src: veyra1, caption: "Petals fall as the scent changes." },
      { src: veyra2, caption: "The bottle, taken apart." },
      { src: veyra3, caption: "Three colours to pick from." },
      { src: veyra4, caption: "Warmer light for the base notes." },
    ],
    code: `${github}/verya`,
  },
];

export const bySlug = (slug: string) => projects.find((project) => project.slug === slug);
