import { SfPanel, SfTab, SfTabPanel, SfTabs } from '@sweepframe/react';
import { ExternalLink, Section } from '../components';
import { employers, skillGroups, summary } from '../resume';

const sections = [
  { id: 'summary', label: 'Summary', role: 'sf-role-tertiary' },
  { id: 'experience', label: 'Experience', role: 'sf-role-secondary' },
  { id: 'open-source', label: 'Open Source', role: 'sf-role-primary' },
  { id: 'skills', label: 'Skills', role: 'sf-role-accent' },
  { id: 'education', label: 'Education', role: 'sf-role-tertiary' },
];

/** Highlights shown before the rest fold away. */
const visibleHighlights = 3;

const jobs = employers.flatMap((employer) => employer.roles.map((role) => ({ employer, role })));

function Highlights({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <>
      <nav className="subnav" aria-label="On this page">
        {sections.map(({ id, label, role }) => (
          <a key={id} className={`sf-pill ${role}`} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <Section id="summary" title="Summary">
        <p>{summary}</p>
      </Section>

      <Section id="experience" title="Experience">
        <SfTabs label="Roles" orientation="horizontal">
          {jobs.map(({ employer, role }) => (
            <SfTab key={role.title}>
              {employer.name} · {role.title}
            </SfTab>
          ))}
          {jobs.map(({ employer, role }) => {
            const more = role.highlights.slice(visibleHighlights);
            return (
              <SfTabPanel key={role.title}>
                <article className="card">
                  <h3>{role.title}</h3>
                  <p className="meta">
                    <ExternalLink href={employer.url}>{employer.name}</ExternalLink> · {role.dates}
                  </p>
                  <Highlights items={role.highlights.slice(0, visibleHighlights)} />
                  {more.length > 0 && (
                    <details>
                      <summary>{more.length} more</summary>
                      <Highlights items={more} />
                    </details>
                  )}
                </article>
              </SfTabPanel>
            );
          })}
        </SfTabs>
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
    </>
  );
}
