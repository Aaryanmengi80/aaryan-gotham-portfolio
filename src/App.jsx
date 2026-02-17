import { useEffect, useState } from 'react'

const profileImage = '/aaryan-photo.jpg'
const resumeFile = '/resume.pdf'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  {
    title: 'Programming & Development',
    items: ['Python', 'Java', 'JavaScript', 'C', 'C++', 'React.js', 'Node.js', 'HTML', 'CSS', 'Tailwind CSS', 'REST APIs'],
  },
  {
    title: 'Data & Analytics',
    items: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Data Cleaning', 'Data Wrangling', 'ETL', 'Business Intelligence'],
  },
  {
    title: 'AI / ML',
    items: ['Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'Prompt Engineering', 'Computer Vision', 'KNN', 'CNN', 'OpenCV'],
  },
  {
    title: 'Cloud / DevOps',
    items: ['Microsoft Azure', 'AWS Cloud', 'CI/CD', 'GitHub Actions', 'Docker', 'Kubernetes', 'Agile/Scrum', 'Git'],
  },
]

const experience = [
  {
    role: 'Developer Intern',
    company: 'Sonata Software',
    time: 'Current',
    points: ['Currently interning as a developer and contributing to product-focused engineering workflows.'],
  },
  {
    role: 'R&D Intern',
    company: 'IIT Jammu',
    time: '05/2025 - 07/2025 | Jammu',
    points: [
      'Developed a prosthetic pressure sensor with 92% testing accuracy.',
      'Applied KNN/CNN pipelines and improved processing precision by 38%.',
      'Built a real-time Python analytics pipeline (3 hours to 40 minutes).',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Simpech',
    time: '04/2025 - 05/2025 | Remote',
    points: [
      'Redesigned dashboard using React + Tailwind, boosting interaction by 45%.',
      'Reduced code redundancy by 60% through modular components.',
      'Built dynamic certificate generation for 500+ users with zero manual input.',
    ],
  },
]

const projects = [
  {
    title: 'Door to Mountains',
    description: 'Built a responsive React + Vite website with Tailwind and clean branded UI.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    link: 'https://github.com/Aaryanmengi80/Door_to_Mountains.git',
  },
  {
    title: 'Study Buddy Extension',
    description: 'Chrome extension for AI-powered study tools and reminders; improved productivity by up to 40%.',
    stack: ['JavaScript', 'Chrome APIs', 'UI Engineering'],
    link: 'https://github.com/Aaryanmengi80/student-buddy-extension.git',
  },
  {
    title: 'Simpech Clone',
    description: 'Recreated a production-grade landing page with 99% layout consistency and sub-1.8s load time.',
    stack: ['Tailwind CSS', 'Frontend Performance', 'Responsive Design'],
    link: 'https://github.com/Aaryanmengi80/simpech.git',
  },
  {
    title: 'Rubik’s Cube Solver',
    description: 'Optimized solver with up to 90% faster solving flow and step-by-step visualization.',
    stack: ['Algorithms', 'UI Design', 'Problem Solving'],
    link: 'https://github.com/Aaryanmengi80/rubik-s-cube-solver.git',
  },
]

const certifications = [
  { name: 'Microsoft Azure Fundamentals – Microsoft, Jun 2025', link: 'https://drive.google.com/file/d/1eEbQ1Qg4k-_2B7WGgE4-dU8xP6xG5hp0/view?usp=sharing' },
  { name: 'Simpech Internship Certificate – Simpech, Apr 2025', link: 'https://drive.google.com/file/d/1JXECmkYE3BHBztCoxugqI8TOLfWSz147/view?usp=drive_link' },
  { name: 'Infosys Cybersecurity – Infosys, Jan 2025', link: 'https://drive.google.com/file/d/19E9vfzconflZ6ZMxCrHSiyFdBEQtY4WW/view?usp=sharing' },
  { name: 'AWS Cloud Assessment – Learn tube, Mar 2025', link: 'https://drive.google.com/file/d/1zb6ZQrnLiwClUejMRFYxz8OyU0HEHDeQ/view?usp=drive_link' },
  { name: 'Intro to OpenAI GPT Models – Infosys, Jan 2025', link: 'https://drive.google.com/file/d/10AIkAARcwWBBJT7Iz9HJWWFXoTmGp_Vo/view?usp=drive_link' },
  { name: 'All About Blockchain & Crypto – Udemy, Mar 2025', link: 'https://drive.google.com/file/d/1lus3J_YDims8UxSR576sljZUG22z973Q/view?usp=drive_link' },
  { name: 'IIT Jammu Internship Certificate – IIT Jammu, Jul 2025', link: 'https://drive.google.com/file/d/1bVJTUgdBVR193QoSgnt4AuLJacT6mE-e/view?usp=drive_link' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25)
    const onMouseMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in')
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    window.addEventListener('scroll', onScroll)
    window.addEventListener('mousemove', onMouseMove)
    onScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <div className="relative overflow-x-hidden text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-20 grid-bg" />
      <div className="spotlight" />
      <img src="/gotham-skyline.svg" alt="Gotham skyline" className="gotham-skyline" />

      <header className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'px-4 pt-3' : 'px-0 pt-0'}`}>
        <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-300 ${scrolled ? 'glass shadow-[0_0_35px_rgba(250,204,21,0.2)] border-yellow-400/30' : 'bg-transparent border-transparent'}`}>
          <a href="#home" className="text-lg font-semibold tracking-tight brand-font">
            <span className="bat-gradient">Aaryan</span><span className="text-slate-300">.gotham</span>
          </a>
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <li key={item.href}><a href={item.href} className="text-slate-300 transition hover:text-yellow-300 hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.75)]">{item.label}</a></li>
            ))}
          </ul>
          <button className="rounded-lg border border-yellow-500/40 px-3 py-2 text-sm md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>Menu</button>
        </nav>
        {menuOpen && <div className="mx-4 mt-2 rounded-xl border border-yellow-500/30 bg-slate-950/95 p-4 backdrop-blur md:hidden">{navItems.map((item) => <a key={item.href} href={item.href} className="block rounded-md px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-yellow-300" onClick={() => setMenuOpen(false)}>{item.label}</a>)}</div>}
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-28 md:px-6">
        <section id="home" className="reveal grid min-h-[85vh] items-center gap-12 py-16 md:grid-cols-2">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-4 py-1 text-xs font-medium text-yellow-300 pulse-glow"><span className="bat-flicker">🦇</span> The Dark Analyst — Business, Data, AI/ML & Frontend</p>
            <h1 className="hero-title text-4xl font-extrabold leading-tight md:text-6xl">Building <span className="bat-gradient">high-impact</span> digital products in Gotham style.</h1>
            <p className="max-w-xl text-base text-slate-300 md:text-lg">I’m <span className="font-semibold text-white">Aaryan Mengi</span>, Final Year CSE at VIT Vellore, currently interning at Sonata Software as a developer.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_35px_rgba(250,204,21,0.35)] transition hover:scale-[1.04]">View Projects</a>
              <a href={resumeFile} download className="glass rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.04] hover:border-yellow-400/70">Download Resume</a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm float-y">
            <div className="glass relative rounded-3xl p-4 card-3d">
              <div className="bat-signal"><span>🦇</span></div>
              <img src={profileImage} alt="Aaryan Mengi profile" className="h-full w-full rounded-2xl object-cover" />
            </div>
          </div>
        </section>

        <section className="reveal py-12">
          <div className="glass quote-card rounded-2xl p-6 md:p-8 card-3d">
            <p className="quote-text text-yellow-200">“It's not who I am underneath, but what I do that defines me.”</p>
            <p className="mt-2 text-sm text-slate-400">— Batman Begins</p>
          </div>
        </section>

        <section id="about" className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">About Me</h2>
          <div className="mt-5 space-y-4 max-w-5xl text-slate-300">
            <p>
              I’m a final-year Computer Science student at VIT Vellore who likes building products where design clarity meets engineering performance.
              My sweet spot is frontend architecture, data-driven interfaces, and turning messy problems into intuitive user experiences.
            </p>
            <p>
              I’ve worked across R&D, frontend development, and data operations—shipping dashboards, AI/ML workflows, and automation features that
              improved speed, consistency, and usability. I enjoy high-ownership roles where I can think like both an engineer and a product person.
            </p>
            <p>
              Outside work, I’m into aviation, Batman-level aesthetics, and experimenting with AI tools. I care about clean systems, sharp UI,
              and shipping work that actually moves metrics.
            </p>
          </div>
        </section>

        <section id="skills" className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Skills</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{skillGroups.map((group) => <article key={group.title} className="glass rounded-2xl p-5 card-3d"><h3 className="text-lg font-semibold text-yellow-300">{group.title}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-full border border-yellow-500/20 bg-slate-900/80 px-3 py-1 text-xs text-slate-300">{item}</span>)}</div></article>)}</div>
        </section>

        <section id="projects" className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Projects</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{projects.map((project) => <article key={project.title} className="glass rounded-2xl p-5 card-3d"><h3 className="text-xl font-semibold">{project.title}</h3><p className="mt-3 text-sm text-slate-300">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map((tech) => <span key={tech} className="rounded-full bg-slate-900/80 px-3 py-1 text-xs text-slate-300">{tech}</span>)}</div><a href={project.link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-yellow-300 hover:text-yellow-200">View Code ↗</a></article>)}</div>
        </section>

        <section id="experience" className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Experience</h2>
          <div className="mt-8 space-y-5">{experience.map((job) => <article key={`${job.company}-${job.role}`} className="glass rounded-2xl p-5 card-3d"><h3 className="text-xl font-semibold">{job.role}</h3><p className="mt-1 text-sm text-yellow-300">{job.company} • {job.time}</p><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">{job.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div>
        </section>

        <section className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Certifications</h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">{certifications.map((cert) => <a key={cert.name} href={cert.link} target="_blank" rel="noreferrer" className="glass rounded-xl px-4 py-3 text-sm text-slate-200 card-3d hover:text-yellow-200">{cert.name}</a>)}</div>
        </section>

        <section id="contact" className="reveal py-20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Contact</h2>
          <p className="mt-3 text-slate-300">Signal me for frontend, AI/ML, analytics, and product work.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <form className="glass space-y-4 rounded-2xl p-6 card-3d" onSubmit={(e) => e.preventDefault()}>
              <input type="text" required placeholder="Your name" className="w-full rounded-lg border border-yellow-500/25 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400" />
              <input type="email" required placeholder="Your email" className="w-full rounded-lg border border-yellow-500/25 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400" />
              <textarea required rows="5" placeholder="Your message" className="w-full rounded-lg border border-yellow-500/25 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400" />
              <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">Send Message</button>
            </form>
            <div className="glass rounded-2xl p-6 card-3d">
              <h3 className="text-xl font-semibold">Social & Reach</h3>
              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <p><span className="font-medium text-white">Email:</span> aaryanmengi80@gmail.com</p>
                <p><span className="font-medium text-white">Phone:</span> +91 7006627303</p>
                <a href="https://github.com/Aaryanmengi80" target="_blank" rel="noreferrer" className="block rounded-lg border border-yellow-500/25 px-4 py-3 text-slate-200 transition hover:border-yellow-300 hover:bg-slate-900">GitHub</a>
                <a href="https://www.linkedin.com/in/aaryanmengi/" target="_blank" rel="noreferrer" className="block rounded-lg border border-yellow-500/25 px-4 py-3 text-slate-200 transition hover:border-yellow-300 hover:bg-slate-900">LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
