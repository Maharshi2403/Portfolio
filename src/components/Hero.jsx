import { profile } from "../data/portfolio";
import { useTypewriter } from "../hooks";
import { ArrowDown, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const { github, linkedin, email, resume } = profile.links;

  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          {profile.availability && (
            <span className="pill">
              <span className="pill__dot" />
              {profile.availability}
            </span>
          )}
          <h1 className="hero__title">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__role mono">
            <span className="hero__prompt">&gt;</span> {role}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              View my work
            </a>
            {resume ? (
              <a href={resume} className="btn btn--ghost" target="_blank" rel="noreferrer">
                <FileIcon width={18} height={18} /> Resume
              </a>
            ) : (
              <a href="#contact" className="btn btn--ghost">
                Get in touch
              </a>
            )}
          </div>

          <div className="socials">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            {email && (
              <a href={`mailto:${email}`} aria-label="Email">
                <MailIcon />
              </a>
            )}
          </div>
        </div>

        <div className="hero__avatar">
          <div className="avatar-ring">
            <img src={profile.avatar} alt={profile.name} width="320" height="400" />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <ArrowDown width={18} height={18} />
      </a>
    </section>
  );
}
