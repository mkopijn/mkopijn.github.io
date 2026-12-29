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
      // Cinematic, layered hero entrance; the CSS intro screen has a graceful fallback.
      const intro = gsap.timeline({delay:1.25,defaults:{ease:'power3.out'}});
      intro.from('.header',{y:-34,opacity:0,duration:.75,clearProps:'all'})
        .from('.hero-copy > *',{y:58,opacity:0,duration:1.05,stagger:.13,clearProps:'all'},'-=.45')
        .from('.hero-portrait',{y:240,opacity:0,scale:1.08,duration:1.65,ease:'power4.out',clearProps:'all'},'-=1.20')
        .from('.hero-bottom',{y:15,opacity:0,duration:.7,clearProps:'all'},'-=.85');
      gsap.utils.toArray('[data-reveal]',root.current).forEach((el)=>{
        const heading=el.querySelector('.section-heading');
        if(heading) gsap.from(heading,{y:65,opacity:0,duration:1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:el,start:'top 84%',once:true}});
        const cards=el.querySelectorAll('.skill-card, .project-card, .gallery figure, .timeline');
        if(cards.length) gsap.from(cards,{y:65,opacity:0,duration:.85,stagger:.10,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:cards[0],start:'top 90%',once:true}});
        if(!heading && !cards.length && el.id !== 'contact') gsap.from(el,{y:35,opacity:0,duration:.8,clearProps:'all',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
      });
      // Re-trigger the Let's Talk reveal whenever the contact section is re-entered,
      // including when navigating back to it from the footer or an earlier section.
      const contactHeading = root.current?.querySelector('.contact h2');
      const contactIntro = root.current?.querySelector('.contact .contact-intro');
      if (contactHeading) {
        const playContactReveal = () => {
          gsap.killTweensOf([contactHeading, contactIntro].filter(Boolean));
          gsap.fromTo(contactHeading,
            {autoAlpha:0,y:75,scale:.94,filter:'blur(10px)'},
            {autoAlpha:1,y:0,scale:1,filter:'blur(0px)',duration:1.05,ease:'power3.out',overwrite:true,clearProps:'all'}
          );
          if (contactIntro) gsap.fromTo(contactIntro,
            {autoAlpha:0,y:30},
            {autoAlpha:1,y:0,duration:.8,delay:.16,ease:'power2.out',overwrite:true,clearProps:'all'}
          );
        };
        ScrollTrigger.create({
          trigger:'#contact',
          start:'top 78%',
          end:'bottom 12%',
          onEnter:playContactReveal,
          onEnterBack:playContactReveal,
        });
      }
      gsap.from('.about-intro-photo',{y:110,opacity:0,scale:.97,duration:1.15,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#about',start:'top 83%',once:true}});
      gsap.from('.about-intro-title',{y:90,opacity:0,duration:1.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#about',start:'top 79%',once:true}});
      gsap.from('.about-intro-card',{y:70,opacity:0,duration:1.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#about',start:'top 76%',once:true}});
    },root.current);
    mm.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)',()=>{
      gsap.to('.hero-portrait',{y:-65,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:1}});
    },root.current);
    return ()=>mm.revert();
  },[]);
  return <div ref={root} className="portfolio">
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-word intro-first">MUGESH</div>
      <div className="intro-word intro-second">PORTFOLIO</div>
      <span className="intro-line" />
      <span className="intro-caption">DATA / DESIGN / DISCOVERY</span>
    </div>
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="header"><a className="brand" href="#home" aria-label="Mugesh Prithiv home">MP<span>.</span></a><button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="main-nav" onClick={()=>setMenu(old=>!old)}>{menu?'Close':'Menu'}</button><nav id="main-nav" className={menu?'nav open':'nav'} onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);document.querySelector('.menu-toggle')?.focus();}}} aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="header-cta" href="#contact">Let's talk <span aria-hidden="true">↗</span></a></header>
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="dot"/> Portfolio / Data analytics</p><h1>MUGESH<br/><span>PRITHIV.J</span></h1><p className="hero-role">Data Analyst <span>/</span> Entry Level</p><p className="intro">Turning raw data into meaningful business insights through analysis, visualization and reporting.</p><div className="actions"><a className="button primary" href="#projects">Explore my work ↗</a><a className="button" href="#resume">Resume ↓</a></div></div><div className="hero-visual"><div className="orbit"/><div className="orbit second"/><div className="hero-grid"/><svg className="hero-market-chart" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs><linearGradient id="market-ice-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#73ddff" stopOpacity=".38"/><stop offset="100%" stopColor="#0b74b8" stopOpacity="0"/></linearGradient><linearGradient id="market-ice-stroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1b7bad"/><stop offset="53%" stopColor="#73ddff"/><stop offset="100%" stopColor="#d9f9ff"/></linearGradient><filter id="market-ice-glow" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="5"/></filter></defs><g className="market-chart-grid"><path d="M0 120H600 M0 240H600 M0 360H600 M0 480H600 M120 0V600 M240 0V600 M360 0V600 M480 0V600" fill="none" stroke="#8dd9ff" strokeOpacity=".13" strokeWidth="1"/></g><path d="M0 505L36 487L70 498L104 452L132 460L162 414L194 434L226 393L258 402L292 340L320 355L351 300L381 311L414 258L445 273L476 214L504 236L538 167L563 184L600 100L600 600L0 600Z" fill="url(#market-ice-area)" className="market-chart-area"/><path className="market-chart-glow" d="M0 505L36 487L70 498L104 452L132 460L162 414L194 434L226 393L258 402L292 340L320 355L351 300L381 311L414 258L445 273L476 214L504 236L538 167L563 184L600 100" fill="none" stroke="#73ddff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" filter="url(#market-ice-glow)"/><path className="market-chart-line" d="M0 505L36 487L70 498L104 452L132 460L162 414L194 434L226 393L258 402L292 340L320 355L351 300L381 311L414 258L445 273L476 214L504 236L538 167L563 184L600 100" fill="none" stroke="url(#market-ice-stroke)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path className="market-chart-arrow" d="M575 105L600 100L599 126" stroke="#d9f9ff" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><g className="market-chart-sparkles" fill="#b7f3ff"><circle cx="162" cy="414" r="3"/><circle cx="292" cy="340" r="3"/><circle cx="414" cy="258" r="3"/><circle cx="538" cy="167" r="3"/></g></svg><img className="hero-portrait" src={imageRoot+'hero-portrait.webp'} alt="Mugesh Prithiv in a black shirt with arms crossed" fetchPriority="high" width="1086" height="1448"/><div className="visual-label">MP / 001<br/>DATA IN FOCUS</div></div><div className="hero-bottom"><span>COIMBATORE / INDIA</span><span>SCROLL TO EXPLORE ↓</span></div></section>
      <div className="ticker" aria-label="Core skills"><div className="ticker-track"><span>PYTHON <b>✳</b> SQL <b>✳</b> EXCEL <b>✳</b> POWER BI <b>✳</b> TABLEAU <b>✳</b>&nbsp;</span><span aria-hidden="true">PYTHON <b>✳</b> SQL <b>✳</b> EXCEL <b>✳</b> POWER BI <b>✳</b> TABLEAU <b>✳</b>&nbsp;</span></div></div>
      <section id="about" className="section about-intro-section wrap" data-reveal aria-labelledby="about-intro-title">
        <div className="about-intro-layout">
          <figure className="about-intro-photo">
            <img src={imageRoot+'about-portrait.webp'} alt="Mugesh Prithiv in a white shirt" loading="lazy" decoding="async" width="1086" height="1448"/>
            <figcaption>MUGESH / THE PERSON BEHIND THE DATA</figcaption>
          </figure>
          <div className="about-intro-content">
            <p className="eyebrow about-intro-kicker">01 / ABOUT ME</p>
            <h2 className="about-intro-title" id="about-intro-title">Intro<span className="about-intro-period">.</span></h2>
            <article className="about-intro-card">
              <p className="about-intro-lead">Hey, I'm <strong>Mugesh Prithiv.J</strong>, an aspiring <strong>Data Analyst</strong> with a background in Commerce (Computer Applications) and practical experience supporting financial and statutory audits.</p>
              <p>I enjoy finding insights in data, transforming raw information into clear visuals, and building useful dashboards. My toolkit includes <strong>Python, SQL, Excel, Power BI, Tableau</strong>, and data visualization libraries.</p>
              <p>Through projects covering finance analytics and business systems, I'm growing my skills in data cleaning, validation, exploratory analysis, and reporting.</p>
              <div className="about-intro-foot"><span>ANALYZE. VISUALIZE. IMPROVE.</span><a href="#projects" aria-label="Explore Mugesh's projects">EXPLORE WORK ↗</a></div>
            </article>
          </div>
        </div>
      </section>
      <section id="skills" className="section wrap" data-reveal><SectionHeading number="02" label="Toolkit">Skills that <em>connect.</em></SectionHeading><div className="skill-grid">{skills.map(([num,title,desc])=><article className="skill-card" key={num}><span className="eyebrow">{num} /</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <section id="experience" className="section wrap" data-reveal><SectionHeading number="03" label="Experience">From audit <em>to analytics.</em></SectionHeading><article className="timeline"><p className="eyebrow">{experience.dates}</p><div><h3>{experience.role}</h3><p>{experience.employer} / {experience.location}</p><ul className="duties">{experience.duties.map(d=><li key={d}>{d}</li>)}</ul></div></article></section>
      <section id="projects" className="section wrap" data-reveal><SectionHeading number="04" label="Selected work">Data in <em>action.</em></SectionHeading><div className="filters" aria-label="Filter projects">{['All','Analytics','Business systems','Web development'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="project-grid">{projects.map(([title,category,tech,desc,url],i)=>(filter==='All'||filter===category)&&<article key={title} className={'project-card '+(i===0?'featured':'')}><ProjectArt index={i}/><div className="project-body"><p className="eyebrow">{category} / {String(i+1).padStart(2,'0')}</p><h3>{title}</h3><p>{desc}</p><p className="tech">{tech}</p><div className="project-links"><a className="button" href={url} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></div><span className="pending">{i===0?"Notebook chart, not a dashboard screenshot":"Application screenshot pending"}</span></div></article>)}</div></section>
      <section id="education" className="section wrap" data-reveal><SectionHeading number="05" label="Education">Always <em>learning.</em></SectionHeading><div className="education-grid">{education.map(e=><article className="skill-card" key={e.title}><p className="eyebrow">{e.dates}</p><h3>{e.title}</h3><p>{e.institution}</p><p>{e.score}</p></article>)}<article id="certification" className="skill-card"><p className="eyebrow">{certification.status}</p><h3>{certification.title}</h3><p>{certification.description}</p></article></div></section>
      <section className="section wrap" id="beyond-work" data-reveal><SectionHeading number="06" label="Beyond work">Life beyond <em>the screen.</em></SectionHeading><div className="gallery">{gallery.map(item=><figure key={item.file}><img src={imageRoot+'lifestyle/'+item.file} alt={item.alt} loading="lazy" decoding="async"/><figcaption>{item.title}</figcaption></figure>)}</div></section>
      <section id="resume" className="section wrap" data-reveal><SectionHeading number="07" label="Resume">My <em>profile.</em></SectionHeading>{flags.resume ? <><p>View my latest Data Analyst resume, or download a copy.</p><div className="actions"><a className="button primary" href="./resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF ↗</a><a className="button" href="./resume.pdf" download="Mugesh_Prithiv_Resume.pdf">Download PDF ↓</a></div><iframe className="resume-frame" title="Mugesh Prithiv Data Analyst resume" src="./resume.pdf" loading="lazy"/></> : <p>Resume preview and download are disabled until publication is authorized.</p>}</section>
      <section id="contact" className="contact section" data-reveal><div className="wrap"><p className="eyebrow">08 / Contact</p><h2>LET'S TALK<span>.</span></h2><p className="contact-intro">Data analytics, business intelligence and new opportunities.</p><ContactForm/><div className="actions"><a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a className="button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div></section>
    </main><footer className="wrap footer"><span>MP. / Mugesh Prithiv.J</span><span>Data Analyst Portfolio · 2026</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
