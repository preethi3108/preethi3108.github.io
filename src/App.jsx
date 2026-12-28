import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react'

const experience = [
  {
    role: 'Senior Associate',
    company: 'Willis Towers Watson (WTW)',
    location: 'Mumbai, India',
    dates: 'Jun 2025 — Present',
    detail:
      'Building AI-driven Microsoft Power Platform solutions to streamline business processes and support enterprise digital transformation.',
    points: [
      'Designed and developed scalable Power Automate cloud workflows for internal business processes, contributing to solution design and governance standards.',
      'Delivered 2 major Power Platform projects.',
      'Delivered an email-triage automation for North America and Great Britain, achieving 99% classification accuracy across 150+ shared mailboxes.',
      'Resolved Power Automate throttling issues with a scalable, optimized solution for reliable, high-volume mailbox processing.',
      'An initial estimate indicates 10+ hours per week of manual triage time saved; this figure is pending validation against actual email volumes and baseline handling time.',
      'Managed solution deployments through Power Platform pipelines, including versioning and release management (ALM).',
      'Collaborated with business stakeholders, solution architects, and business analysts to shape secure, maintainable solutions.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'NuAIg',
    location: 'Remote, India',
    dates: 'Apr 2024 — Jun 2025',
    detail:
      'Connected apps, data, and intelligent automation for a U.S.-based senior living healthcare organization, helping teams move from repetitive tasks to reliable workflows.',
    points: [
      'Designed and optimized Power Automate Desktop flows to streamline business processes, reduce manual effort, and improve operational efficiency.',
      'Built Canvas and Model-Driven Power Apps with data validation, business rules, responsive UI, and role-based security.',
      'Integrated Salesforce APIs with Power Apps and Power Automate for data retrieval, processing, and cross-portal synchronization.',
      'Developed and demonstrated AI Builder models for automated data extraction as a proof of concept.',
      'Delivered 4 end-to-end automation projects, owning design, development, unit testing, and deployment, and supported 1 ongoing enterprise project.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Burns & McDonnell',
    location: 'Mumbai, India',
    dates: 'Jul 2022 — Apr 2024',
    detail:
      'Delivered Power Platform applications and automations for enterprise clients, from requirements gathering through deployment.',
    points: [
      'Developed Canvas and Model-Driven Power Apps and Power Automate cloud flows for enterprise clients.',
      'Integrated Power Apps with SharePoint Online, Dataverse, SQL Server, and Oracle.',
      'Managed application lifecycle activities, including solution packaging, deployment, and enhancements.',
      'Gathered and analyzed business requirements and translated them into scalable Power Platform solutions.',
      'Delivered 8 major projects and 2+ enhancements, meeting quality and timeline expectations.',
    ],
  },
]

const skillGroups = [
  {
    number: '01',
    title: 'Power Platform',
    icon: Layers3,
    skills: ['Power Apps', 'Canvas & Model-Driven', 'Power Automate', 'Cloud & Desktop flows', 'Dataverse', 'AI Builder', 'Copilot Studio', 'Power Platform ALM'],
  },
  {
    number: '02',
    title: 'Integration & data',
    icon: Workflow,
    skills: ['SharePoint Online', 'SQL Server', 'Oracle', 'Salesforce APIs', 'HTML', 'CSS'],
  },
  {
    number: '03',
    title: 'Tools & ways of working',
    icon: Code2,
    skills: ['Git & GitHub', 'Azure DevOps', 'Jira', 'GitHub Copilot', 'Microsoft Copilot', 'Agile delivery'],
  },
]

const projects = [
  {
    index: '01',
    type: 'Intelligent automation',
    title: 'Turning business processes into intelligent workflows',
    description:
      'Power Automate cloud flows and AI prompts designed to reduce repetitive work and support enterprise digital transformation.',
    tags: ['Power Automate', 'AI prompts', 'ALM'],
    icon: Sparkles,
  },
  {
    index: '02',
    type: 'Business applications',
    title: 'Purpose-built apps for connected teams',
    description:
      'Responsive Canvas and Model-Driven apps with business rules, role-based access, and integrations across enterprise data sources.',
    tags: ['Power Apps', 'Dataverse', 'Salesforce'],
    icon: Layers3,
  },
  {
    index: '03',
    type: 'AI proof of concept',
    title: 'Making document data easier to work with',
    description:
      'An AI Builder proof of concept exploring automated data extraction as part of an end-to-end intelligent automation workflow.',
    tags: ['AI Builder', 'Power Platform', 'Automation'],
    icon: Workflow,
  },
]

const certifications = [
  {
    code: 'PL-900',
    name: 'Microsoft Power Platform Fundamentals',
    issuer: 'Microsoft',
    badge: '/PL-900 Badge.png',
    href: 'https://learn.microsoft.com/en-us/users/ambatipreethij-1979/credentials/ece3978285553f4c',
  },
  {
    code: 'GH-900',
    name: 'GitHub Foundations',
    issuer: 'GitHub',
    badge: '/GH-900 Certification Badge.png',
    href: 'https://learn.microsoft.com/en-us/users/ambatipreethij-1979/credentials/98010277f098dfe2',
  },
  {
    code: 'GH-300',
    name: 'GitHub Copilot',
    issuer: 'GitHub',
    badge: '/GH-300 Certification Badge.png',
    href: 'https://learn.microsoft.com/en-us/users/ambatipreethij-1979/credentials/16509faab545e46f',
  },
]

function SectionHeading({ eyebrow, title, intro, number }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Preethi Ambati, home">
          Preethi Ambati
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {[
            ['About', '#about'],
            ['Expertise', '#expertise'],
            ['Experience', '#experience'],
            ['Work', '#work'],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="main" className="min-h-screen">
        <section className="hero page-gutter" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="status-dot" />SENIOR POWER PLATFORM ENGINEER <span className="eyebrow-divider">/</span> MUMBAI, INDIA</p>
            <h1>Engineering<br />intelligent <span>solutions.</span></h1>
            <p className="hero-role">Senior Power Platform Engineer</p>
            <p className="hero-location">Senior Associate at Willis Towers Watson · Mumbai, India</p>
            <p className="hero-intro">
              I turn complex business needs into thoughtful apps, connected workflows, and AI-powered experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="/Preethi_Ambati_Resume.pdf" download>
                Download résumé <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-mark">04+</span> years building</span>
              <span><span className="meta-mark">12+</span> projects delivered</span>
            </div>
          </div>

          <div className="hero-art reveal">
            <div className="profile-art">
              <img className="profile-photo" src="/Preethi_Ambati.png" alt="Portrait of Preethi Ambati" />
            </div>
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span />SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap page-gutter" id="about">
          <SectionHeading
            number="01"
            eyebrow="Professional summary"
            title={<>Technology should<br />make work feel <em>lighter.</em></>}
            intro="I am a Senior Power Platform Engineer with 4+ years of experience designing and developing scalable business solutions using Power Apps, Power Automate, Dataverse, and AI-driven technologies. Passionate about process automation, system integration, and digital transformation, I build efficient, secure, and user-friendly solutions that simplify complex business processes."
          />
          <div className="about-bottom reveal">
            <div className="about-note">
              <Sparkles size={18} />
              <p>From first conversation to release day, I care about solutions that are useful, maintainable, and genuinely adopted.</p>
            </div>
            <div className="about-facts">
              <div><span>Based in</span><strong><MapPin size={14} /> Mumbai, India</strong></div>
              <div><span>Education</span><strong>BE, Computer Engineering</strong></div>
              <div><span>University</span><strong>University of Mumbai</strong></div>
            </div>
          </div>
        </section>

        <section className="expertise section-wrap page-gutter" id="expertise">
          <SectionHeading
            number="02"
            eyebrow="What I bring"
            title={<>A toolkit for<br /><em>meaningful</em> momentum.</>}
            intro="The right platform is only part of the solution. I connect technology choices with thoughtful delivery and the people who use them."
          />
          <div className="skill-grid">
            {skillGroups.map(({ number, title, icon: Icon, skills }, index) => (
              <article className="skill-card reveal" key={title} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="skill-card-top"><span>{number}</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <div className="tag-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-wrap page-gutter" id="experience">
          <SectionHeading
            number="03"
            eyebrow="The journey so far"
            title={<>Built through<br /><em>real-world</em> impact.</>}
            intro="Four years of partnering with teams across technology, engineering, insurance, and U.S. senior living healthcare—delivering solutions from discovery through deployment."
          />
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item reveal" key={job.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-main">
                  <div className="job-heading">
                    <div><h3>{job.role}</h3><p>{job.company} <span>·</span> {job.location}</p></div>
                    <time>{job.dates}</time>
                  </div>
                  <p className="job-detail">{job.detail}</p>
                  <ul>{job.points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work section-wrap page-gutter" id="work">
          <SectionHeading
            number="04"
            eyebrow="Selected work"
            title={<>Solutions with<br /><em>purpose.</em></>}
            intro="A few themes from projects delivered across enterprise environments. Client-specific details are kept private."
          />
          <div className="project-list">
            {projects.map(({ index, type, title, description, tags, icon: Icon }) => (
              <article className="project-card reveal" key={index}>
                <div className="project-index">{index}</div>
                <div className="project-info">
                  <p className="project-type">{type}</p>
                  <h3>{title}</h3>
                  <p className="project-description">{description}</p>
                  <div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-mark"><Icon size={25} strokeWidth={1.4} /><ArrowUpRight size={16} /></div>
              </article>
            ))}
          </div>
          <p className="work-note"><BriefcaseBusiness size={15} /> 12+ end-to-end automation projects delivered across three organizations.</p>
        </section>

        <section className="credentials section-wrap page-gutter" id="credentials">
          <SectionHeading
            number="05"
            eyebrow="Learning & credentials"
            title={<>Curiosity, <em>certified.</em></>}
            intro="A growing foundation in the tools shaping modern work."
          />
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <a
                className="cert-card reveal"
                key={cert.code}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <img className="cert-badge" src={cert.badge} alt={`${cert.name} certification badge`} />
                <p>{cert.issuer} <span>· {cert.code}</span></p>
                <h3>{cert.name}</h3>
                <span className="cert-status">View credential <ExternalLink size={12} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact page-gutter" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow"><span>06</span> A GOOD PLACE TO START</p>
            <h2>Have a challenge<br />worth <em>solving?</em></h2>
            <p className="contact-copy">I’m always happy to talk about thoughtful automation, Power Platform, and what your team is building next.</p>
            <a className="button button-light" href="mailto:preethiambati3108@gmail.com">
              Start a conversation <ArrowRight size={17} />
            </a>
            <div className="contact-details">
              <a href="mailto:preethiambati3108@gmail.com"><Mail size={15} /> preethiambati3108@gmail.com</a>
            </div>
            <div className="contact-orb" aria-hidden="true"><ArrowUpRight size={36} strokeWidth={1} /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-gutter">
        <a className="wordmark" href="#home">Preethi Ambati</a>
        <p>Thoughtfully engineered in Mumbai, India.</p>
        <div className="footer-links">
          <a href="mailto:preethiambati3108@gmail.com" aria-label="Email Preethi"><Mail size={17} /></a>
          <a href="https://github.com/preethi3108" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/preethiambati1a6241205/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a>
          <a href="#home" aria-label="Back to top"><ExternalLink size={16} /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Preethi Ambati</span>
      </footer>
    </>
  )
}

export default App
