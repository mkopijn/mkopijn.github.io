import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { imageRoot, gallery, projects, previews } from './data/visual.js';
import { profile, skills, experience, education, certification } from './data/resume.js';
import { getPublicationFlags } from './services/contact-config.js';
import ContactForm from "./components/ContactForm.jsx";

const links = [['About','about'],['Skills','skills'],['Experience','experience'],['Work','projects'],['Education','education'],['Contact','contact']];
function SectionHeading({number, label, children}) { return <div className="section-heading"><p className="eyebrow">{number} / {label}</p><h2>{children}</h2></div>; }
function ProjectArt({index}) {
  const preview = previews[index];
  return <figure className="project-preview"><img src={'./images/projects/'+preview.file} alt={preview.alt} loading="lazy" decoding="async" width="800" height="450"/><figcaption>{preview.label}</figcaption>{preview.extra && <a className="chart-link" href={'./images/projects/'+preview.extra} target="_blank" rel="noopener noreferrer" aria-label={preview.extraAlt}>View monthly trend chart ↗</a>}</figure>;
}
export default function App() {
  const root = useRef(null);
  const [menu,setMenu] = useState(false);
  const [filter,setFilter] = useState('All');
  const flags = getPublicationFlags(import.meta.env);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.from('.hero-copy > *',{y:20,opacity:0,stagger:.09,duration:.65,clearProps:'all'});
      gsap.from('.hero-portrait',{y:25,opacity:0,duration:.9,clearProps:'all'});
      gsap.utils.toArray('[data-reveal]',root.current).forEach(el=>gsap.from(el,{y:24,opacity:0,duration:.65,clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
    },root.current);
    return ()=>mm.revert();
  },[]);
  return <div ref={root} className="portfolio">
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="header"><a className="brand" href="#home" aria-label="Mugesh Prithiv home">MP<span>.</span></a><button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="main-nav" onClick={()=>setMenu(old=>!old)}>{menu?'Close':'Menu'}</button><nav id="main-nav" className={menu?'nav open':'nav'} onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);document.querySelector('.menu-toggle')?.focus();}}} aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="header-cta" href="#contact">Let's talk <span aria-hidden="true">↗</span></a></header>
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="dot"/> Portfolio / Data analytics</p><h1>MUGESH<br/><span>PRITHIV.J</span></h1><p className="hero-role">Data Analyst <span>/</span> Entry Level</p><p className="intro">Turning raw data into meaningful business insights through analysis, visualization and reporting.</p><div className="actions"><a className="button primary" href="#projects">Explore my work ↗</a><a className="button" href="#resume">Resume ↓</a></div></div><div className="hero-visual"><div className="orbit"/><div className="orbit second"/><div className="hero-grid"/><img className="hero-portrait" src={imageRoot+'hero-portrait.webp'} alt="Mugesh Prithiv in a black shirt with arms crossed" fetchPriority="high" width="1086" height="1448"/><div className="visual-label">MP / 001<br/>DATA IN FOCUS</div></div><div className="hero-bottom"><span>COIMBATORE / INDIA</span><span>SCROLL TO EXPLORE ↓</span></div></section>
      <div className="ticker" aria-label="Core skills">PYTHON <b>✳</b> SQL <b>✳</b> EXCEL <b>✳</b> POWER BI <b>✳</b> TABLEAU</div>
      <section id="about" className="section wrap" data-reveal><SectionHeading number="01" label="About">Commerce meets <em>data.</em></SectionHeading><div className="about-grid"><figure className="about-photo"><img src={imageRoot+'about-portrait.webp'} alt="Mugesh in a white linen shirt" loading="lazy" decoding="async" width="1086" height="1448"/><figcaption>01 / Behind the data</figcaption></figure><div className="about-copy"><p className="large-copy">{profile.summary}</p><p>{profile.expertise}</p><p>{profile.strengths}</p><p>Languages: {profile.languages.join(" · ")}</p><div className="stats"><div><strong>{String(projects.length).padStart(2,"0")}</strong><span>Portfolio projects</span></div><div><strong>7.29</strong><span>Degree CGPA</span></div></div></div></div></section>
      <section id="skills" className="section wrap" data-reveal><SectionHeading number="02" label="Toolkit">Skills that <em>connect.</em></SectionHeading><div className="skill-grid">{skills.map(([num,title,desc])=><article className="skill-card" key={num}><span className="eyebrow">{num} /</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <section id="experience" className="section wrap" data-reveal><SectionHeading number="03" label="Experience">From audit <em>to analytics.</em></SectionHeading><article className="timeline"><p className="eyebrow">{experience.dates}</p><div><h3>{experience.role}</h3><p>{experience.employer} / {experience.location}</p><ul className="duties">{experience.duties.map(d=><li key={d}>{d}</li>)}</ul></div></article></section>
      <section id="projects" className="section wrap" data-reveal><SectionHeading number="04" label="Selected work">Data in <em>action.</em></SectionHeading><div className="filters" aria-label="Filter projects">{['All','Analytics','Business systems','Web development'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="project-grid">{projects.map(([title,category,tech,desc,url],i)=>(filter==='All'||filter===category)&&<article key={title} className={'project-card '+(i===0?'featured':'')}><ProjectArt index={i}/><div className="project-body"><p className="eyebrow">{category} / {String(i+1).padStart(2,'0')}</p><h3>{title}</h3><p>{desc}</p><p className="tech">{tech}</p><div className="project-links"><a className="button" href={url} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></div><span className="pending">{i===0?"Notebook chart, not a dashboard screenshot":"Application screenshot pending"}</span></div></article>)}</div></section>
      <section id="education" className="section wrap" data-reveal><SectionHeading number="05" label="Education">Always <em>learning.</em></SectionHeading><div className="education-grid">{education.map(e=><article className="skill-card" key={e.title}><p className="eyebrow">{e.dates}</p><h3>{e.title}</h3><p>{e.institution}</p><p>{e.score}</p></article>)}<article id="certification" className="skill-card"><p className="eyebrow">{certification.status}</p><h3>{certification.title}</h3><p>{certification.description}</p></article></div></section>
      <section className="section wrap" id="beyond-work" data-reveal><SectionHeading number="06" label="Beyond work">Life beyond <em>the screen.</em></SectionHeading><div className="gallery">{gallery.map(item=><figure key={item.file}><img src={imageRoot+'lifestyle/'+item.file} alt={item.alt} loading="lazy" decoding="async"/><figcaption>{item.title}</figcaption></figure>)}</div></section>
      <section id="resume" className="section wrap" data-reveal><SectionHeading number="07" label="Resume">My <em>profile.</em></SectionHeading>{flags.resume ? <><p>View my latest Data Analyst resume, or download a copy.</p><div className="actions"><a className="button primary" href="./resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF ↗</a><a className="button" href="./resume.pdf" download="Mugesh_Prithiv_Resume.pdf">Download PDF ↓</a></div><iframe className="resume-frame" title="Mugesh Prithiv Data Analyst resume" src="./resume.pdf" loading="lazy"/></> : <p>Resume preview and download are disabled until publication is authorized.</p>}</section>
      <section id="contact" className="contact section" data-reveal><div className="wrap"><p className="eyebrow">08 / Contact</p><h2>LET'S TALK<span>.</span></h2><p>Data analytics, business intelligence and new opportunities.</p><ContactForm/><div className="actions"><a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a className="button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div></section>
    </main><footer className="wrap footer"><span>MP. / Mugesh Prithiv.J</span><span>Development preview · Not published</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
