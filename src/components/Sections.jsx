import { experience, profile, projects, skillGroups } from "../data/portfolio";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import Featured from "./Featured";

function SectionHeader({ index, title, subtitle }) {
  return (
    <header className="section__header reveal">
      <span className="section__index mono">{index}</span>
      <h2 className="section__title">{title}</h2>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </header>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader index="01" title="About me" />
        <div className="about">
          <div className="about__text reveal">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="about__stats">
            {profile.highlights.map((h, i) => (
              <div className="card stat reveal" style={{ "--d": `${i * 80}ms` }} key={h.label}>
                <span className="stat__value gradient-text">{h.value}</span>
                <span className="stat__label">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  if (!experience.length) return null;
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader index="02" title="Experience" subtitle="Where I've worked and what I've built." />
        <ol className="timeline">
          {experience.map((job) => (
            <li className="timeline__item reveal" key={`${job.company}-${job.role}`}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="card timeline__card">
                <div className="timeline__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline__company">
                      {job.company}
                      {job.location && <span> · {job.location}</span>}
                    </p>
                  </div>
                  <span className="timeline__period mono">{job.period}</span>
                </div>
                <ul className="timeline__points">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {job.tech?.length > 0 && (
                  <div className="tags">
                    {job.tech.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader index="03" title="Skills & tools" subtitle="The stack I reach for most." />
        <div className="skills">
          {skillGroups.map((group, i) => (
            <div className="card skills__group reveal" style={{ "--d": `${i * 70}ms` }} key={group.title}>
              <h3 className="skills__title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((s) => (
                  <li className="chip" key={s.name}>
                    {s.icon && (
                      <img
                        src={s.icon}
                        alt=""
                        width="20"
                        height="20"
                        loading="lazy"
                        className={s.mono ? "chip__icon--mono" : undefined}
                      />
                    )}
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader index="04" title="Projects" subtitle="Recent work I'm most proud of, and earlier builds." />
        <Featured />
        <h3 className="subhead reveal">
          <span className="mono">{"//"}</span> More projects
        </h3>
        <div className="projects">
          {projects.map((p, i) => (
            <article
              className={`card project reveal ${p.featured ? "project--featured" : ""}`}
              style={{ "--d": `${(i % 3) * 80}ms` }}
              key={p.name}
            >
              <div className="project__media">
                <img src={p.image} alt={`${p.name} preview`} loading="lazy" />
              </div>
              <div className="project__body">
                <h3 className="project__title">{p.name}</h3>
                <p className="project__desc">{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project__links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <GitHubIcon width={16} height={16} /> Code
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight width={16} height={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="projects__more reveal">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
            More on GitHub <ArrowUpRight width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { github, linkedin, email } = profile.links;
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="card contact reveal">
          <span className="section__index mono">05</span>
          <h2 className="section__title">Let's build something together</h2>
          <p className="section__subtitle">
            I'm always happy to talk about new projects, roles, or ideas. The fastest way to reach me is below.
          </p>
          <div className="hero__cta contact__cta">
            {email ? (
              <a href={`mailto:${email}`} className="btn btn--primary">
                <MailIcon width={18} height={18} /> Say hello
              </a>
            ) : (
              <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn--primary">
                <LinkedInIcon width={18} height={18} /> Message on LinkedIn
              </a>
            )}
            <a href={github} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <GitHubIcon width={18} height={18} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="mono">Built with React + Vite</span>
      </div>
    </footer>
  );
}
