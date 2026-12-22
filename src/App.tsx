import { SfFrame, SfPanel } from '@sweepframe/react';
import type { ReactNode } from 'react';
import { employers, skillGroups, summary } from './resume';

const sections = [
  { id: 'summary', label: 'Summary', role: 'sf-role-tertiary' },
  { id: 'experience', label: 'Experience', role: 'sf-role-secondary' },
  { id: 'open-source', label: 'Open Source', role: 'sf-role-primary' },
  { id: 'skills', label: 'Skills', role: 'sf-role-accent' },
  { id: 'education', label: 'Education', role: 'sf-role-tertiary' },
];

function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  );
}

function Intro() {
  return (
    <div className="intro">
      <img
        className="headshot"
        src="/avatar.webp"
        alt="Illustrated portrait of Noah B. Johnson"
        width="150"
        height="150"
      />
      <div>
        <p className="subtitle">Engineering lead building high-performing teams and resilient, scalable platforms</p>
        <p className="meta">Madison, Wisconsin, United States</p>
        <div className="contact">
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
          <ExternalLink className="sf-pill sf-role-accent" href="/resume/resume.pdf">
            Resume (PDF)
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}

export function App() {
  return (
    <SfFrame className="site-frame" landmarks fill>
      <h1 slot="title">Noah B. Johnson</h1>
      {sections.map(({ id, label, role }) => (
        <a key={id} slot="nav" className={`sf-block ${role}`} href={`#${id}`}>
          {label}
        </a>
      ))}
      <span slot="nav" className="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true" />

      <div className="content">
        <Intro />

        <Section id="summary" title="Summary">
          <p>{summary}</p>
        </Section>

        <Section id="experience" title="Experience">
          {employers.map((employer) => (
            <article className="card" key={employer.name}>
              <h3>
                <ExternalLink href={employer.url}>{employer.name}</ExternalLink>
              </h3>
              <p className="meta">{employer.tenure}</p>
              {employer.roles.map((role) => (
                <div className="role" key={role.title}>
                  <h4>{role.title}</h4>
                  <p className="meta">{role.dates}</p>
                  <ul>
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </Section>

        <Section id="open-source" title="Open Source">
          <article className="card">
            <h3>
              <ExternalLink href="https://github.com/genealogix/glx">Genealogix (GLX)</ExternalLink>
            </h3>
            <p className="meta">Creator and lead maintainer</p>
            <p>
              An open standard and Go CLI for collaborative, Git-native genealogy archives, designed to succeed GEDCOM:
              YAML records validated by JSON Schema, GEDCOM import and export, search, citations and a local viewer.
              Apache 2.0.
            </p>
          </article>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {skillGroups.map((group) => (
              <SfPanel key={group.name} heading={group.name}>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </SfPanel>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <article className="card">
            <h3>Luther College</h3>
            <p>Data Science, Computer Science minor · 2015 to 2019</p>
          </article>
        </Section>
      </div>
    </SfFrame>
  );
}
