"use client";

import { Check, Copy, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, type Project } from "./profile";

const sections = ["Home", "Projects", "Tech stack", "About"];
const anchor = (name: string) => name.toLowerCase().replace(" ", "-");

export function Header() {
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("Home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(anchor(name))!);
    const update = () => {
      let current = "Home";
      targets.forEach((element, i) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.38) current = sections[i];
      });
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function changeTheme() {
    const html = document.documentElement;
    const theme = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = theme;
    try { localStorage.setItem("sk-theme", theme); } catch { /* Private browsing */ }
  }

  return (
    <header onKeyDown={event => {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
    }}>
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label="Sidhesh Kumar, home" onClick={() => setMenu(false)}>SK<span>.</span></a>
        <nav id="navigation" aria-label="Main" className={menu ? "open" : ""}>
          {sections.map(name => <a key={name} href={"#" + anchor(name)}
            aria-current={section === name ? "location" : undefined}
            onClick={() => setMenu(false)}>{name}</a>)}
        </nav>
        <div className="bar-actions">
          <button className="icon-button theme" aria-label="Toggle color theme" onClick={changeTheme}>
            <Moon size={19} /><Sun size={20} />
          </button>
          <a className="button small" href="#contact" onClick={() => setMenu(false)}>Get in touch <ArrowUpRight size={16} /></a>
          <button ref={toggle} className="icon-button menu" aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

export function ProjectButton({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <h3><button className="project-button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {project.title}<ArrowUpRight size={22}/>
      </button></h3>
      <dialog ref={dialog} aria-labelledby={project.id + "-title"}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-inner">
          <button className="icon-button close" aria-label="Close project" onClick={() => dialog.current?.close()}><X /></button>
          <h2 id={project.id + "-title"}>{project.title}</h2>
          {project.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="actions">
            <a className="button" href={profile.github + "/" + project.repo} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight /></a>
            {project.demo && <a className="button secondary" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight /></a>}
          </div>
        </div>
      </dialog>
    </>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(timer);
  }, [status]);

  return <button className="icon-button copy" aria-label="Copy email address" onClick={async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied!");
    } catch { setStatus("Select the address to copy"); }
  }}>
    {status === "Copied!" ? <Check /> : <Copy />}
    <span role="status">{status}</span>
  </button>;
}
