import { SfReadout } from '@sweepframe/react';
import { useEffect, useState } from 'react';
import { ExternalLink, Section } from '../components';

const stats = [
  { value: 25, label: 'Million images a month' },
  { value: 10, label: 'Second median processing' },
  { value: 95, label: 'Percent less downtime' },
  { value: 6, label: 'Engineers on the team' },
];

const projects = [
  {
    name: 'Genealogix (GLX)',
    url: 'https://github.com/genealogix/glx',
    description: 'An open standard and Go CLI for collaborative, Git-native genealogy archives.',
  },
  {
    name: 'Sweepframe',
    url: 'https://sweepframe.dev',
    description: 'A web UI library inspired by the displays of Star Trek. This site is built with it.',
  },
];

/** Counts up from zero when the page opens. The element skips the count under reduced motion. */
function Stat({ value, label }: { value: number; label: string }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    setShown(0);
    const timer = setTimeout(() => setShown(value), 100);
    return () => clearTimeout(timer);
  }, [value]);
  return <SfReadout value={String(shown)} label={label} countUp />;
}

export function Home() {
  return (
    <>
      <div className="intro">
        <img
          className="headshot"
          src="/avatar.webp"
          alt="Illustrated portrait of Noah B. Johnson"
          width="150"
          height="150"
        />
        <div>
          <p className="subtitle">Engineering lead and hands-on systems architect in Madison, Wisconsin.</p>
          <p className="bio">
            I lead the image recognition platform team at <ExternalLink href="https://www.form.com">FORM</ExternalLink>,
            and I grow engineers by giving them ownership of whole systems.
          </p>
          <div className="pills">
            <a className="sf-pill sf-role-primary" href="/about/">
              More about me
            </a>
            <ExternalLink className="sf-pill sf-role-accent" href="/resume/resume.pdf">
              Resume (PDF)
            </ExternalLink>
          </div>
        </div>
      </div>

      <Section id="work" title="At work">
        <div className="stats">
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="projects">
          {projects.map((project) => (
            <article className="card" key={project.name}>
              <h3>
                <ExternalLink href={project.url}>{project.name}</ExternalLink>
              </h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="pills">
          <a className="sf-pill sf-role-primary" href="mailto:noah@noahbjohnson.net">
            noah@noahbjohnson.net
          </a>
          <a className="sf-pill sf-role-secondary" href="tel:+19203269112">
            (920) 326-9112
          </a>
          <ExternalLink className="sf-pill sf-role-tertiary" href="https://www.linkedin.com/in/noahbjohnson">
            LinkedIn
          </ExternalLink>
          <ExternalLink className="sf-pill sf-role-tertiary" href="https://github.com/noahbjohnson">
            GitHub
          </ExternalLink>
        </div>
      </Section>
    </>
  );
}
