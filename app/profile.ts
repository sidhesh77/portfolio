export const profile = {
  github: "https://github.com/sidhesh77",
  linkedin: "https://www.linkedin.com/in/sidhesh-ojha/",
  email: "sidheshk32@gmail.com",
  resume: "/Sidhesh_Kumar_Resume.pdf",
};

export const projects = [
  {
    id: "canvas",
    title: "CanvasSync",
    repo: "CanvasSync",
    demo: "https://canvassync-zeta.vercel.app/demo",
    summary: "A shared whiteboard where teams can sketch, edit text, and chat in real time.",
    details: [
      "People join a board with a six-character code. As someone draws or types, the others see the work take shape before the edit is saved.",
      "The drawing surface uses the Canvas API for zooming, selection, and PNG export. Supabase Realtime carries live edits and chat between participants.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Canvas API"],
  },
  {
    id: "email",
    title: "Fake Email",
    repo: "-fake-email_",
    demo: "https://fake-email-one.vercel.app/",
    summary: "A disposable inbox for receiving real emails without sharing your personal address.",
    details: [
      "Generate a temporary address and read incoming messages in the browser. The inbox checks for new mail so you can keep the tab open while you wait.",
      "I built the SMTP receiver and HTTP API in Rust and deployed them on EC2. PostgreSQL stores messages until a scheduled cleanup clears them.",
    ],
    stack: ["Rust", "Next.js", "PostgreSQL", "AWS EC2"],
  },
  {
    id: "dns",
    title: "DNS Resolver",
    repo: "dns-resolver",
    demo: null,
    summary: "A command-line tool that translates domain names into IP addresses using raw DNS packets.",
    details: [
      "I built this to follow a DNS lookup byte by byte. The client encodes a domain name, builds a query packet, and sends it to a recursive DNS server over UDP.",
      "The parser reads the reply, follows pointers in compressed names, and extracts the IP addresses from the answer records.",
    ],
    stack: ["Rust", "UDP", "DNS", "CLI"],
  },
] as const;

export type Project = (typeof projects)[number];
