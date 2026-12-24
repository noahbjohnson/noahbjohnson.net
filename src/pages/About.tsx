import { SfTab, SfTabPanel, SfTabs } from '@sweepframe/react';
import { ExternalLink, ScrollFrame, SiteNav } from '../Frame';

interface Job {
  /** Start year and a short label, for the tab. */
  year: number;
  label: string;
  title: string;
  where: string;
  intro?: string;
  points: string[];
  color: 'primary' | 'secondary' | 'tertiary' | 'accent';
}

const jobs: Job[] = [
  {
    year: 2026,
    label: 'FORM, Lead',
    title: 'Lead Software Engineer',
    where: 'FORM, April 2026 to now',
    intro: 'I lead the six engineers who own image recognition, from the public APIs through to reporting.',
    points: [
      'Led the team through the move to Temporal, which cut processing time in half.',
      "Brought Trax's image recognition into our platform when the two companies merged.",
      'Grew the team from three to six, with new hires shipping to production in their first two weeks.',
    ],
    color: 'primary',
  },
  {
    year: 2025,
    label: 'FORM, Senior',
    title: 'Senior Software Engineer',
    where: 'FORM, April 2025 to April 2026',
    intro: "I was technical lead for the platform's architecture and roadmap.",
    points: [
      'Designed our external image recognition API and led the build.',
      'Wrote the playbook for moving work between cloud regions. It got us through several regional problems with no downtime.',
      'Ran the response for most production incidents.',
    ],
    color: 'secondary',
  },
  {
    year: 2022,
    label: 'FORM, Engineer',
    title: 'Software Engineer',
    where: 'FORM, August 2022 to April 2025',
    points: [
      'Moved the reporting app from NoSQL to Postgres with no downtime and no lost data.',
      "Cut that app's ingest and operations costs by about 90%.",
      'Led the move from a homegrown orchestrator to Google Cloud Workflows without taking anything down.',
    ],
    color: 'tertiary',
  },
  {
    year: 2020,
    label: 'Kion, Engineer',
    title: 'GCP Software Engineer',
    where: 'Kion, September 2020 to July 2022',
    points: [
      'Built Google Cloud support for a cloud governance product from scratch, and owned it from design through customer issues.',
      'Shipped full-stack features, with Go on the back end.',
    ],
    color: 'accent',
  },
];

const fields = [
  ['Languages', 'Go, TypeScript, JavaScript, Python, SQL'],
  ['Cloud', 'Google Cloud, Terraform, PagerDuty'],
  ['Data and workflows', 'Temporal, PostgreSQL, Kafka, OpenSearch'],
  ['Front end', 'React, web components'],
  ['AI tooling', 'Claude Code, custom agents and skills'],
];

export function About() {
  return (
    <div className="window">
      <ScrollFrame label="About" heading="About" sidebar={<SiteNav current="/about/" />}>
        <section className="prose">
          <p>
            I care about simple designs, code the next person can follow, and leaving a system easier to run than I found
            it. I work with smart people, and my job is to clear the blockers and let them be smart. I'd rather give an
            engineer a problem to own than a list of tickets, and stay close enough to help when it gets hard.
          </p>
          <div className="pills">
            <ExternalLink className="sf-pill sf-role-primary" href="/resume/resume.pdf">
              Resume (PDF)
            </ExternalLink>
            <a className="sf-pill sf-role-tertiary" href="mailto:noah@noahbjohnson.net">
              Email me
            </a>
          </div>
        </section>

        <section>
          <h2>Where I've worked</h2>
          {/* On a phone, on paper and without scripts, site.css drops the tabs and stacks every job. */}
          <SfTabs className="jobs" label="Jobs" orientation="horizontal">
            {jobs.map(({ year, label }) => (
              <SfTab key={year}>
                <span className="job-tab">
                  <span className="job-tab__year">{year}</span> {label}
                </span>
              </SfTab>
            ))}
            {jobs.map(({ year, title, where, intro, points, color }) => (
              <SfTabPanel key={year}>
                <article className={`sf-wall__panel wall-${color}`}>
                  <div>
                    <h3>{title}</h3>
                    <p className="where">{where}</p>
                  </div>
                  {intro && <p>{intro}</p>}
                  <ul>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </SfTabPanel>
            ))}
          </SfTabs>
        </section>

        <section>
          <h2>What I work with</h2>
          <dl className="sf-fields">
            {fields.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>School</h2>
          <p>Luther College, Data Science, Computer Science minor, 2015 to 2019</p>
        </section>
      </ScrollFrame>
    </div>
  );
}
