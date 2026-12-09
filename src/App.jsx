
import { useState } from "react";
import profile from "./assets/profile.jpg";
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Menu,
  X,
  Mail,
  Database,
  Globe,
  Layers,
  MapPin,
  MessageCircle,
  Server,
  Terminal,
  Sparkles,
} from "lucide-react";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

const skills = [
  {
    category: "Programming Languages",
    icon: Code2,
    items: ["JavaScript (ES6+)", "TypeScript", "SQL"],
  },
  {
    category: "Frontend Development",
    icon: Globe,
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
    ],
  },
  {
    category: "Backend Development",
    icon: Server,
    items: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["MongoDB", "Mongoose", "SQL"],
  },
  {
    category: "State Management",
    icon: Layers,
    items: ["Redux Toolkit"],
  },
  {
    category: "Tools & Technologies",
    icon: Terminal,
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

const projects = [
  {
    number: "01",
    title: "DevTinder",
    category: "Full Stack Development",
    description:
      "A developer networking platform that allows developers to create profiles, discover other developers and send connection requests. Implemented JWT authentication and centralized state management.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "JWT",
    ],
    icon: Code2,
  },
  {
    number: "02",
    title: "Food Ordering App",
    category: "Frontend Development",
    description:
      "A responsive food-ordering application with search, filtering and dynamic routing. Built reusable React components and integrated API-based data rendering using Fetch API.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "React Hooks",
      "Fetch API",
    ],
    icon: Globe,
  },
  {
    number: "03",
    title: "School ERP Management System",
    category: "Full Stack Development",
    description:
      "A web-based school management system designed to manage students, parents, staff, admissions, academic years, classes, sections and transport services. Includes transport workflows and planned QR-based student pickup verification.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
    ],
    icon: Database,
  },
];

const responsibilities = [
  "Designed MongoDB schemas for students, parents, staff, classes, sections and academic years.",
  "Developed REST APIs using Node.js and Express.js for school management operations.",
  "Implemented input validation, error handling and API testing.",
  "Planned parent registration, student admission and role-based access control.",
  "Designed transport workflows for buses, routes, drivers and student seat allocation.",
  "Planned QR code-based student pickup verification and audit logging.",
];

function SectionHeading({ label, title, highlight, description }) {
  return (
    <div className="mb-14">
      <p className="mb-4 text-sm font-bold tracking-[5px] text-cyan-400">
        {label}
      </p>

      <h2 className="text-4xl font-extrabold sm:text-5xl">
        {title}{" "}
        <span className="text-cyan-400">{highlight}</span>
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl leading-7 text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-3xl font-extrabold">
            HK<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-gray-400 transition hover:text-cyan-400"
              >
                {link}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-cyan-400 px-6 py-3 font-bold text-black transition hover:bg-cyan-300 lg:block"
          >
            Let's Talk
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 bg-[#080b14] px-6 py-7 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={closeMenu}
                className="text-gray-300 transition hover:text-cyan-400"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

    

{/* HERO SECTION */}
<section
  id="home"
  className="relative flex min-h-screen scroll-mt-24 items-center px-6 pb-20 pt-32"
>
  {/* Background Effects */}
  <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

  <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

  <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

    {/* LEFT CONTENT */}
    <div>
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm text-cyan-400">
        <Sparkles size={17} />
        Full Stack Developer
      </div>

      <p className="mb-5 font-semibold tracking-[5px] text-gray-400">
        HELLO, I'M
      </p>

      <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">
        Harshal
        <br />
        <span className="text-cyan-400">Kharde.</span>
      </h1>

      <h2 className="mt-6 text-2xl font-semibold text-gray-300">
        Full Stack Developer
      </h2>

      <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
        I am a Full Stack Developer with hands-on experience
        building responsive and scalable web applications
        using the MERN stack and Next.js. I enjoy developing
        modern user interfaces, building REST APIs and
        creating practical software solutions.
      </p>

      {/* ACTION BUTTONS */}
      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="flex items-center gap-2 rounded-full bg-cyan-400 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-cyan-300"
        >
          View Projects
          <ArrowUpRight size={19} />
        </a>

        <a
          href="#contact"
          className="rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Contact Me
        </a>
      </div>

      {/* SOCIAL LINKS */}
      <div className="mt-10 flex items-center gap-6">
        <a
          href="https://github.com/harshkharde14"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Code2
            size={26}
            className="text-gray-400 transition hover:text-cyan-400"
          />
        </a>

        <a
          href="https://linkedin.com/in/harshal-kharde-83903a408"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-8 w-8 items-center justify-center rounded border border-white/20 text-sm font-bold text-gray-400 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          in
        </a>

        <a
          href="mailto:khardeharshal57@gmail.com"
          aria-label="Email"
        >
          <Mail
            size={26}
            className="text-gray-400 transition hover:text-cyan-400"
          />
        </a>
      </div>
    </div>

    {/* RIGHT SIDE - PROFILE PHOTO (ONLY ONCE) */}
    <div className="flex justify-center">
      <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 shadow-[0_0_100px_rgba(34,211,238,0.15)] sm:h-96 sm:w-96">

        {/* Profile Photo */}
        <div className="h-60 w-60 overflow-hidden rounded-full border-4 border-cyan-400/50 bg-[#111827] shadow-2xl sm:h-80 sm:w-80">
          <img
            src={profile}
            alt="Harshal Kharde"
            className="h-full w-full rounded-full object-cover object-center"
          />
        </div>

        {/* Floating Code Icon */}
        <div className="absolute -right-4 top-12 rounded-xl border border-white/10 bg-[#111827] p-4 shadow-xl">
          <Code2 className="text-cyan-400" size={28} />
        </div>

        {/* Floating Database Icon */}
        <div className="absolute -bottom-3 left-0 rounded-xl border border-white/10 bg-[#111827] p-4 shadow-xl">
          <Database className="text-purple-400" size={28} />
        </div>

      </div>
    </div>

  </div>
</section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-24 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="ABOUT ME"
            title="Building Ideas Into"
            highlight="Reality."
            description="A little about my background, professional journey and passion for technology."
          />

          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="leading-8 text-gray-400">
                I am a Bachelor of Computer Science graduate
                with hands-on experience in full stack web
                development. I have experience working with
                React.js, Next.js, Node.js, Express.js and MongoDB
                to build responsive and scalable applications.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                Currently, I am working on a School ERP Management
                System at Zyden-it-Solution, developing backend
                APIs and database structures for school and
                transport management operations.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                I enjoy learning new technologies, solving
                programming challenges and building applications
                that solve real-world problems.
              </p>

              <a
                href="#experience"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
              >
                My Experience <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-cyan-400/50">
                <BriefcaseBusiness size={35} className="mb-5 text-cyan-400" />
                <h3 className="text-3xl font-bold">1 Year</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Hands-on Experience
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-cyan-400/50">
                <GraduationCap size={35} className="mb-5 text-purple-400" />
                <h3 className="text-3xl font-bold">BCS</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Computer Science
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-cyan-400/50">
                <Code2 size={35} className="mb-5 text-cyan-400" />
                <h3 className="text-2xl font-bold">MERN</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Stack Development
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-cyan-400/50">
                <Database size={35} className="mb-5 text-purple-400" />
                <h3 className="text-2xl font-bold">Backend</h3>
                <p className="mt-2 text-sm text-gray-400">
                  API Development
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="scroll-mt-24 bg-[#0d1220] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="MY EXPERTISE"
            title="Technical"
            highlight="Skills."
            description="Technologies, frameworks and development tools I use to build web applications."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.category}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-xl bg-cyan-400/10 p-3">
                      <Icon size={28} className="text-cyan-400" />
                    </div>

                    <h3 className="text-lg font-bold">
                      {skill.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-sm text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-7">
            <h3 className="mb-4 font-bold text-cyan-400">
              Soft Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Problem Solving",
                "Technical Documentation",
                "Team Collaboration",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/5 px-4 py-3 text-sm text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="scroll-mt-24 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="MY JOURNEY"
            title="Professional"
            highlight="Experience."
            description="My professional experience and contributions to real-world software development."
          />

          <div className="relative border-l border-cyan-400/30 pl-7 sm:pl-12">
            <div className="absolute -left-2 top-2 h-4 w-4 rounded-full border-4 border-cyan-400 bg-[#080b14]" />

            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-cyan-400/40 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="mb-3 text-sm font-semibold tracking-wider text-cyan-400">
                    PROFESSIONAL EXPERIENCE
                  </p>

                  <h3 className="text-2xl font-bold sm:text-3xl">
                    Full Stack Developer
                  </h3>

                  <p className="mt-3 text-lg font-medium text-gray-300">
                    Zyden-it-Solution
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} />
                    Ahmedabad, Gujarat
                  </p>
                </div>

                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-400">
                  Oct 2025 – Present
                </span>
              </div>

              <div className="my-8 h-px bg-white/10" />

              <h4 className="mb-5 font-semibold">
                Project: School ERP Management System
              </h4>

              <p className="mb-6 leading-7 text-gray-400">
                Developing a web-based school management system
                to manage students, parents, staff, admissions,
                academic years, classes, sections and transport
                services.
              </p>

              <h4 className="mb-5 font-semibold">
                Roles & Responsibilities
              </h4>

              <ul className="space-y-4 text-gray-400">
                {responsibilities.map((item, index) => (
                  <li key={index} className="flex gap-3 leading-7">
                    <span className="mt-1 text-cyan-400">▹</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/10 pt-7">
                <h4 className="mb-4 font-semibold text-cyan-400">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-3">
                  {[
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "REST APIs",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white/5 px-4 py-2 text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="scroll-mt-24 bg-[#0d1220] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="MY WORK"
            title="Featured"
            highlight="Projects."
            description="Some of my development projects and practical applications built using modern web technologies."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <div
                  key={project.number}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#111827] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-extrabold text-cyan-400/30">
                      {project.number}
                    </span>

                    <div className="rounded-xl bg-cyan-400/10 p-4">
                      <Icon
                        size={28}
                        className="text-cyan-400 transition group-hover:scale-110"
                      />
                    </div>
                  </div>

                  <p className="mt-8 text-sm font-semibold text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-5 flex-1 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/5 px-3 py-2 text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className="scroll-mt-24 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="EDUCATION"
            title="My"
            highlight="Education."
          />

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-cyan-400/40 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <GraduationCap
                  size={48}
                  className="mb-6 text-cyan-400"
                />

                <h3 className="text-2xl font-bold sm:text-3xl">
                  Bachelor of Computer Science (BCS)
                </h3>

                <p className="mt-5 max-w-3xl leading-7 text-gray-400">
                  Sangamner Nagarpalika Arts, D. J. Malpani
                  Commerce & B. N. Sarda Science College
                </p>

                <p className="mt-4 text-gray-300">
                  Savitribai Phule Pune University
                </p>
              </div>

              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm text-cyan-400">
                2023 – 2026
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 border-t border-white/10 pt-7">
              <div className="rounded-xl bg-white/5 px-6 py-4">
                <p className="text-sm text-gray-500">
                  Qualification
                </p>
                <p className="mt-2 font-semibold">
                  Graduation
                </p>
              </div>

              <div className="rounded-xl bg-white/5 px-6 py-4">
                <p className="text-sm text-gray-500">
                  CGPA
                </p>
                <p className="mt-2 font-semibold">
                  7.5 / 10
                </p>
              </div>

              <div className="rounded-xl bg-white/5 px-6 py-4">
                <p className="text-sm text-gray-500">
                  University
                </p>
                <p className="mt-2 font-semibold">
                  SPPU
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="scroll-mt-24 bg-[#0d1220] px-6 py-28"
      >
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 font-semibold tracking-[5px] text-cyan-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-extrabold sm:text-6xl">
            Let's Work{" "}
            <span className="text-cyan-400">Together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            I am interested in new opportunities, collaborations
            and challenging development projects. Feel free to
            contact me.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <a
              href="mailto:khardeharshal57@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-cyan-400/50"
            >
              <div className="rounded-xl bg-cyan-400/10 p-4">
                <Mail className="text-cyan-400" size={27} />
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="mt-1 break-all font-semibold">
                  khardeharshal57@gmail.com
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/917385721287"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-green-400/50"
            >
              <div className="rounded-xl bg-green-400/10 p-4">
                <MessageCircle className="text-green-400" size={27} />
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp</p>
                <p className="mt-1 font-semibold">
                  +91 7385721287
                </p>
              </div>
            </a>

            <a
              href="https://github.com/harshkharde14"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-cyan-400/50"
            >
              <div className="rounded-xl bg-white/10 p-4">
                <Code2 className="text-white" size={27} />
              </div>

              <div>
                <p className="text-sm text-gray-500">GitHub</p>
                <p className="mt-1 font-semibold">
                  harshkharde14
                </p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/harshal-kharde-83903a408"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-blue-400/50"
            >
              <div className="rounded-xl bg-blue-400/10 p-4">
             <div className="rounded-xl bg-blue-400/10 p-4">
  <span className="text-xl font-bold text-blue-400">in</span>
</div>
              </div>

              <div>
                <p className="text-sm text-gray-500">LinkedIn</p>
                <p className="mt-1 font-semibold">
                  Harshal Kharde
                </p>
              </div>
            </a>
          </div>

          <a
            href="mailto:khardeharshal57@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-400 px-8 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-cyan-300"
          >
            Let's Talk
            <ArrowUpRight size={20} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <a href="#home" className="text-3xl font-extrabold">
            HK<span className="text-cyan-400">.</span>
          </a>

          <p className="text-center text-sm text-gray-500">
            © 2026 Harshal Kharde. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="text-sm text-gray-400 transition hover:text-cyan-400"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
