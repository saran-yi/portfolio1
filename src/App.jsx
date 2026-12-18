import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Sparkles, ExternalLink, MapPin, Instagram
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Book Heaven',
    type: 'E-COMMERCE / DJANGO',
    description: 'A Django bookstore with searchable, filterable book listings, detailed book pages, account registration, a working cart, checkout, and order history.',
    stack: ['Python', 'Django', 'HTML', 'CSS'],
    folder: 'project-01',
    image: '/images/book%20heven.png',
    repo: 'https://github.com/saran-yi/ecommerce',
    note: 'Book Heaven screenshot'
  },
  {
    number: '02',
    title: 'Social Media Platform',
    type: 'SOCIAL WEB APP / DJANGO',
    description: 'A social web app with member profiles, a post feed, and tools to create and browse community updates.',
    stack: ['Python', 'Django', 'JavaScript'],
    folder: 'project-02',
    image: '/images/socialmedia%20(2).png',
    repo: 'https://github.com/saran-yi/socialmedia',
    note: 'Social Media Platform screenshot'
  },
  {
    number: '03',
    title: 'Real-time Communication',
    type: 'REAL-TIME WEB / WEBRTC',
    description: 'A collaboration experience exploring video calls, screen sharing, file sharing and a shared whiteboard.',
    stack: ['JavaScript', 'WebRTC', 'Node.js'],
    folder: 'project-03',
    image: '/images/realtime.png',
    repo: 'https://github.com/saran-yi/realtime',
    note: 'Replace with your real-time app screenshot'
  },
  {
    number: '04',
    title: 'ReferrixAI',
    type: 'HEALTH TECH / AI',
    description: 'An AI-powered healthcare referral concept designed to support smoother patient referrals and continuity of care.',
    stack: ['AI', 'Healthcare', 'Innovation'],
    folder: 'project-04',
    image: '/images/referx%20ai.jpg',
    note: 'Replace with your ReferrixAI screenshot'
  }
];

const skills = [
  ['01', 'Python', 'Backend & scripting'],
  ['02', 'Java', 'Object-oriented programming'],
  ['03', 'C++', 'Programming fundamentals'],
  ['04', 'JavaScript', 'Interactive web experiences'],
  ['05', 'React', 'Frontend development'],
  ['06', 'Django', 'Backend web development'],
  ['07', 'PHP', 'Web development'],
  ['08', 'SQL', 'Database fundamentals'],
  ['09', 'HTML & CSS', 'Web interfaces'],
  ['10', 'Node.js', 'Server-side JavaScript']
];



function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className}
    initial={{ opacity: 0, y: 55, filter: 'blur(8px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: false, amount: 0.16 }}
    transition={{ duration: .85, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>;
}

function SectionHeading({ index, eyebrow, title, italic }) {
  return <div className="section-heading">
    <span className="eyebrow"><span>{index}</span> / {eyebrow}</span>
    <h2>{title} <em>{italic}</em></h2>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const galleryRef = useRef(null);
  const cursorX = useSpring(useMotionValue(-100), { stiffness: 180, damping: 24 });
  const cursorY = useSpring(useMotionValue(-100), { stiffness: 180, damping: 24 });
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 650);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.line-reveal').forEach(el => observer.observe(el));
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const sendMessage = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`);
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`);
    window.location.href = `mailto:yilkalfiker4@gmail.com?subject=${subject}&body=${body}`;
  };
  const nav = [['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Recognition', '#recognition'], ['Contact', '#contact']];

  return <div className={`site ${loaded ? 'is-loaded' : ''}`} onPointerMove={event => { cursorX.set(event.clientX); cursorY.set(event.clientY); }}>
    <div className="cosmic-glow" aria-hidden="true" />
    <div className="starfield" aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ '--star': i, '--x': `${(i * 47 + 11) % 100}%`, '--y': `${(i * 71 + 5) % 100}%` }} />)}</div>
    <motion.div className="cursor-orb" style={{ x: cursorX, y: cursorY }} aria-hidden="true" />
    <motion.div className="reading-progress" style={{ scaleX: progressScale }} />
    <div className="loader"><span>FY.</span><i>LOADING THE PORTFOLIO</i></div>

    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>FY<span>.</span></a>
      <span className="topbar-note">SOFTWARE ENGINEER / ETHIOPIA</span>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X size={21}/> : <Menu size={21}/>}
      </button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>LET'S TALK <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="hero-kicker"><span className="status-dot"></span> AVAILABLE FOR COLLABORATION <span className="kicker-line"></span> 2026</div>
        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-intro">HELLO, I'M FIKER YILKAL</p>
            <h1 className="hero-title">
              <span className="hero-giant">PORTFOLIO</span>
              <span className="hero-hello">Hello, I'm</span><br/>
              <span className="serif-word">Fiker</span> Yilkal<span className="period">.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-description">Software engineering student creating thoughtful digital experiences, one curious idea at a time.</p>
              <a href="#about" className="round-link" aria-label="Scroll to about"><ArrowDown size={20}/></a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src="/images/profile.webp" alt="Fiker by the water" className="portrait"/>
              <div className="portrait-shade"></div>
              <span className="portrait-label">A LITTLE ABOUT ME - 01/04</span>
            </div>
            <div className="portrait-stamp"><span>CREATIVE<br/>MIND</span><Sparkles size={19}/></div>
            <p className="portrait-caption">BAHIR DAR, ETHIOPIA<br/>09 degrees 41' N / 37 degrees 24' E</p>
          </div>
        </div>
        <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="scroll-line"></span><span>DESIGN / CODE / CURIOSITY</span></div>
        <div className="hero-side-note">PORTFOLIO - SELECTED WORK & THOUGHTS</div>
      </section>

      <section className="intro-band">
        <div className="band-label">A NOTE FROM ME</div>
        <p>I believe good technology starts with <em>understanding people</em>, then building something that makes a real difference.</p>
        <Sparkles className="band-mark" aria-hidden="true" />
      </section>

      <section className="about section-pad" id="about">
        <SectionHeading index="01" eyebrow="ABOUT ME" title="About" italic="me."/>
        <div className="about-layout about-text-only">
          <Reveal className="about-text">
            <p className="about-lead">I'm a Software Engineering student who loves turning ideas into useful digital products.</p>
            <p className="body-copy">My interests sit at the intersection of web development, problem-solving and emerging technology. I enjoy learning by building, from full-stack applications to ideas that address real challenges in my community.</p>
            <p className="body-copy">I'm currently studying Software Engineering at Bahir Dar University, Ethiopia, and growing my skills one project at a time.</p>
            <div className="about-facts">
              <div><span>BASED IN</span><strong>Bahir Dar, Ethiopia</strong></div>
              <div><span>FOCUS</span><strong>Software Engineering</strong></div>
              <div><span>CURRENTLY</span><strong>Learning & building</strong></div>
            </div>
            <a href="#contact" className="text-link">GET IN TOUCH <ArrowUpRight size={16}/></a>
          </Reveal>
        </div>
        <div className="about-more">
          <span className="eyebrow">HOW I LIKE TO BUILD</span>
          <div className="about-more-grid">
            <Reveal className="about-more-card"><img className="about-more-image" src="/images/teamwork.jpg" alt="People collaborating around a shared idea"/><span>01 / LISTEN</span><h3>Start with people.</h3><p>I look for the real need behind an idea before deciding what to build.</p></Reveal>
            <Reveal delay={.08} className="about-more-card"><img className="about-more-image" src="/images/Coding%20Feels%20you%20better.jpg" alt="A learner exploring programming ideas"/><span>02 / EXPLORE</span><h3>Stay curious.</h3><p>Each project is a chance to learn a new tool, test a concept, and get better.</p></Reveal>
            <Reveal delay={.16} className="about-more-card"><img className="about-more-image" src="/images/1084030572887390190.jpg" alt="Code, build, create: turning ideas into digital solutions"/><span>03 / MAKE</span><h3>Build with care.</h3><p>I bring design and code together to make useful experiences feel considered.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <SectionHeading index="02" eyebrow="A FEW THINGS I'VE BUILT" title="Selected" italic="work."/>
        <div className="work-intro"><p>Experiments, coursework and ideas shaped into working products. More projects are always in progress.</p><span>2024 - 2026</span></div>
        <div className="project-list">
          {projects.map((project, i) => <Reveal key={project.number} delay={i * .06} className={`project-row ${i % 2 ? 'reverse' : ''}`}>
            <div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
            <div className="project-visual">
              {project.image ? <img className="project-image" src={project.image} alt={`${project.title} screenshot`} /> : <div className={`project-placeholder ${project.folder}`}>
                <div className="placeholder-top"><span>PROJECT PREVIEW</span><span>ADD YOUR IMAGE</span></div>
                <div className="placeholder-center"><Code2 size={34}/><span>{project.note}</span></div>
                <div className="placeholder-bottom"><span>FY. / SELECTED WORK</span><span>SCREENSHOT SLOT</span></div>
              </div>}
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              {project.repo ? <a className="project-coming" href={project.repo} target="_blank" rel="noreferrer">VIEW SOURCE ON GITHUB <Github size={14}/><ArrowUpRight size={14}/></a> : <span className="project-coming">AI HEALTHCARE REFERRAL CONCEPT <ArrowUpRight size={14}/></span>}
            </div>
          </Reveal>)}
        </div>
        <div className="work-footnote"><img className="work-footnote-image" src="/images/make%20it%20happen.jpg" alt="Make it happen"/><div className="work-footnote-copy"><span>HAVE A PROJECT IN MIND?</span><a href="#contact">LET'S MAKE IT HAPPEN <ArrowUpRight size={17}/></a></div></div>
      </section>

      <section className="skills section-pad" id="skills">
        <SectionHeading index="03" eyebrow="TOOLS IN MY TOOLKIT" title="Skills &" italic="tools."/>
        <div className="skills-intro"><p>Tools I use to learn, solve problems, and build useful digital experiences.</p><span>ALWAYS LEARNING</span></div>
        <div className="skills-grid">
          {skills.map(([num, name, desc], i) => <Reveal key={name} delay={(i % 5) * .05} className="skill-item">
            <span className="skill-number">{num}</span>
            <div><h3>{name}</h3><p>{desc}</p></div>
            <ArrowUpRight className="skill-arrow" size={17}/>
          </Reveal>)}
        </div>
        <div className="skills-note"><Sparkles size={17}/> CURRENTLY EXPLORING: AI, PRODUCT THINKING & BETTER USER EXPERIENCES</div>
      </section>

      <section className="recognition section-pad" id="recognition">
        <SectionHeading index="04" eyebrow="MILESTONES & MOMENTS" title="Work worth" italic="celebrating."/>
        <div className="award-feature">
          <div className="award-left">
            <span className="award-year">2026 / HACKATHON</span>
            <img className="award-team-image" src="/images/DevHers.jpg" alt="Team DevHers celebrating together" />
            <div className="award-laurel"><Sparkles size={30}/></div>
            <h3><span>FIRST PLACE</span></h3>
            <span className="award-name-overlay">DevHers</span>
            <span className="award-caption">AI FOR HEALTH HACKATHON</span>
          </div>
          <div className="award-right">
            <span className="eyebrow">01 / TEAM DEVHERS</span>
            <h4>ReferrixAI</h4>
            <p>Our team won first place at the AI for Health Hackathon with ReferrixAI, a healthcare referral solution concept focused on helping improve patient referral coordination.</p>
            <p className="thanks">With gratitude to iceaddis, Alyah Innovation Hub, and Business Incubation and Techno Entrepreneurship Center (BitTec).</p>
            <div className="award-people">TEAMWORK / INNOVATION / IMPACT</div>
          </div>
        </div>
        <div className="cert-heading"><div><span className="eyebrow">THE PAPER TRAIL</span><h3>Certificates & <em>recognition.</em></h3></div><span>TRAINING & TEAM ACHIEVEMENT</span></div>
        <div className="certificate-grid">
          <div className="certificate-slot">
            <a className="certificate-preview" href="/images/from%20AI%20health%20hackaton%20we%20get%20first%20place.jpg" target="_blank" rel="noreferrer"><img src="/images/from%20AI%20health%20hackaton%20we%20get%20first%20place.jpg" alt="Venture Meda Health Tech Innovation Hackathon first place certificate awarded to Team DevHers" /></a>
            <div className="certificate-caption"><span>FIRST PLACE / HEALTH TECH HACKATHON</span><span>2026 / TEAM DEVHERS</span></div>
          </div>
          <div className="certificate-slot">
            <a className="certificate-preview certificate-pdf" href="/images/Fiker-Yilkal-ecommerce-en-certificate.pdf" target="_blank" rel="noreferrer" aria-label="Open Fiker Yilkal e-commerce certificate PDF"><iframe src="/images/Fiker-Yilkal-ecommerce-en-certificate.pdf#toolbar=0&navpanes=0" title="E-commerce course certificate preview" tabIndex="-1" /><span>OPEN CERTIFICATE <ArrowUpRight size={14}/></span></a>
            <div className="certificate-caption"><span>E-COMMERCE CERTIFICATE</span><span>VIEW PDF</span></div>
          </div>
          <div className="certificate-slot">
            <a className="certificate-preview" href="/images/049-Fiker-Yilkal.png" target="_blank" rel="noreferrer"><img src="/images/049-Fiker-Yilkal.png" alt="OpenAI DevDay Community Hackathon certificate of participation awarded to Fiker Yilkal" /></a>
            <div className="certificate-caption"><span>OPENAI DEVDAY COMMUNITY HACKATHON</span><span>2026 / PARTICIPATION</span></div>
          </div>
        </div>      </section>

      <section className="visual-archive section-pad" aria-label="Project and certificate image gallery">
        <div className="archive-heading"><div><span className="eyebrow">A VISUAL TOUR</span><h2>Projects & <em>milestones.</em></h2></div><div className="archive-controls"><button onClick={() => galleryRef.current?.scrollBy({ left: -360, behavior: 'smooth' })} aria-label="Scroll gallery left"><ArrowLeft size={18}/></button><button onClick={() => galleryRef.current?.scrollBy({ left: 360, behavior: 'smooth' })} aria-label="Scroll gallery right"><ArrowRight size={18}/></button></div></div>
        <div className="visual-archive-track" ref={galleryRef} tabIndex="0" aria-label="Scrollable project and certificate images">
          {[
            ['Book Heaven', '/images/book%20heven.png', 'Book Heaven project screenshot'],
            ['Social Media', '/images/socialmedia%20(2).png', 'Social media app screenshot'],
            ['Real-time Communication', '/images/realtime.png', 'Real-time communication app screenshot'],
            ['ReferrixAI', '/images/referx%20ai.jpg', 'ReferrixAI portal screenshot'],
            ['Health Tech Hackathon', '/images/from%20AI%20health%20hackaton%20we%20get%20first%20place.jpg', 'First place hackathon certificate'],
            ['OpenAI DevDay', '/images/049-Fiker-Yilkal.png', 'OpenAI DevDay participation certificate'],
            ['E-commerce Certificate', '/images/Fiker-Yilkal-ecommerce-en-certificate.pdf#toolbar=0&navpanes=0', 'E-commerce certificate preview', 'pdf']
          ].map(([title, src, alt, format], i) => <article className="archive-card" key={title}>{format === 'pdf' ? <iframe src={src} title={alt} tabIndex="-1"/> : <img src={src} alt={alt}/>}<span>0{i + 1} / {title}</span></article>)}
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-top"><span className="eyebrow">05 / HAVE A GOOD IDEA?</span><Sparkles className="contact-star" aria-hidden="true"/></div>
        <h2>Let's create<br/>something <em>meaningful.</em></h2>
        <p className="contact-copy">Open to learning, collaboration, and conversations about ideas that can make a difference.</p>
        <form className="message-form" onSubmit={sendMessage}>
          <label>Your name<input name="name" autoComplete="name" required placeholder="How should I address you?" /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label>Your message<textarea name="message" rows="5" required placeholder="Tell me what is on your mind..." /></label>
          <button className="contact-email" type="submit">SEND A MESSAGE <ArrowUpRight size={22}/></button>
          <p className="form-note">Your email app will open with your message ready to send.</p>
        </form>
        <div className="contact-bottom">
          <div><span>BASED IN</span><strong>Bahir Dar, Ethiopia</strong></div>
          <div className="socials">
            <a href="https://github.com/saran-yi" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href="mailto:yilkalfiker4@gmail.com" aria-label="Email"><Mail/></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <a href="#home" className="footer-brand">FY<span>.</span></a>
      <span>DESIGNED & BUILT WITH CURIOSITY</span>
      <a href="#home">BACK TO TOP</a>
      <span>(C) 2026 FIKER YILKAL</span>
    </footer>
  </div>;
}

export default App;

