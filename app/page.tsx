import { ArrowDown, ArrowUp, ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import {
  siGithub, siRust, siPython, siTypescript, siCplusplus, siReact, siNextdotjs,
  siNodedotjs, siFastapi, siSupabase, siPostgresql, siDocker, siGit, type SimpleIcon,
} from "simple-icons";
import { Art } from "./art";
import { Computer } from "./computer";
import { Header, ProjectButton, CopyEmail } from "./controls";
import { profile, projects } from "./profile";

function Brand({ icon }: { icon: SimpleIcon }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>;
}

function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Brand icon={siGithub} /></a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2 0a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm3.5 3.3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM3.7 9h3.6v11.4H3.7zm6 0h3.4v1.55h.05a3.78 3.78 0 0 1 3.37-1.85c3.61 0 4.28 2.38 4.28 5.46v6.24h-3.56v-5.53c0-1.33-.02-3.05-1.86-3.05-1.87 0-2.14 1.45-2.14 2.96v5.62H9.7z" fillRule="evenodd"/>
        </svg>
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Sidhesh"><Mail size={23} strokeWidth={1.9}/></a>
    </div>
  );
}

function Resume() {
  return <a className="button secondary" target="_blank" rel="noopener noreferrer" href={profile.resume}><FileText /> View resume</a>;
}

function Intro() {
  return (
    <section id="home" className="hero wrap" aria-labelledby="name">
      <div className="intro">
        <div className="role">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {Array.from({length: 6}, (_, i) => <path key={i} d="M12 0v24" stroke="currentColor" strokeWidth="2.8" transform={`rotate(${30 * i} 12 12)`} />)}
          </svg>
          Software Developer
        </div>
        <h1 id="name">Sidhesh Kumar<span>.</span></h1>
        <p>I build full-stack web apps and systems tools, from real-time whiteboards to DNS clients in Rust.</p>
        <div className="actions">
          <a className="button" href="#projects">View projects <ArrowDown /></a>
          <Resume />
        </div>
        <div className="meta"><Socials /><span className="location"><MapPin size={16}/>Chandigarh, India</span></div>
      </div>
      <Computer />
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="wrap block">
      <div className="heading">
        <h2>Selected projects<span>.</span></h2>
        <a className="text-link" target="_blank" rel="noopener noreferrer" href={profile.github + "?tab=repositories"}>View all on GitHub <ArrowUpRight size={17}/></a>
      </div>
      <div className="projects">
        {projects.map(project => (
          <article key={project.id}>
            <Art id={project.id} />
            <ProjectButton project={project} />
            <p>{project.summary}</p>
            <ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const tools = [siTypescript, siPython, siRust, siCplusplus, siReact, siNextdotjs, siNodedotjs, siFastapi, siPostgresql, siSupabase, siDocker, siGit];

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Header />
      <main>
        <Intro />
        <Projects />
        <section className="wrap block" id="tech-stack">
          <h2>Tech stack<span>.</span></h2>
          <ul className="tools">
            {tools.map(tool => <li key={tool.title}><Brand icon={tool} />{tool.title}</li>)}
          </ul>
        </section>
        <section className="wrap block about" id="about">
          <div>
            <h2>About me<span>.</span></h2>
            <p>I’m studying computer science and engineering at UIET, Panjab University. I like working on both sides of an interface. For Fake Email, that meant building the inbox you see in your browser and the Rust server that receives the mail.</p>
            <p>Outside of software, I’ve competed in kabaddi at the national level.</p>
            <Resume />
          </div>
          <div className="experience">
            <h3>Experience</h3>
            <div><strong>AI Intern</strong><small>Oct 2026 – Present</small>
              <p>Infosys</p>
              <p>I work on FranchiseOps AI, using outlet records to flag operational issues and suggest next steps.</p>
            </div>
            <div><strong>Software Developer Intern</strong><small>Jun – Nov 2025</small>
              <p>DIC, Panjab University</p>
              <p>I built a university chatbot that searches over 100 PDFs and answers questions with a locally hosted language model.</p>
            </div>
          </div>
        </section>
        <section className="wrap block contact" id="contact">
          <h2>Get in touch<span>.</span></h2>
          <div className="email-link"><a href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight /></a><CopyEmail /></div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Sidhesh Kumar</span>
        <Socials />
        <a href="#home" className="text-link">Back to top <ArrowUp size={16}/></a>
      </footer>
    </>
  );
}
