import { ExternalLink, Frame, SiteNav } from '../Frame';

interface Job {
  id: string;
  /** Start year and short name, for the numbered menu. */
  year: number;
  short: string;
  title: string;
  where: string;
  intro?: string;
  points: string[];
  color: 'primary' | 'secondary' | 'tertiary' | 'accent';
}

const jobs: Job[] = [
  {
    id: 'lead',
    year: 2026,
    short: 'Lead',
    title: 'Lead Software Engineer',
    where: 'FORM, April 2026 to now',
    intro: 'I lead the six engineers who own image recognition, from the public APIs through to reporting.',
    points: [
      'Led the team through the move to Temporal, which cut processing time in half.',
      "Brought Trax's image recognition into our platform when the two companies merged.",
    ],
    color: 'primary',
  },
  {
    id: 'senior',
    year: 2025,
    short: 'Senior',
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
    id: 'engineer',
    year: 2022,
    short: 'Engineer',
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
    id: 'kion',
    year: 2020,
    short: 'Kion',
    title: 'GCP Software Engineer',
    where: 'Kion, September 2020 to July 2022',
    points: [
      'Built Google Cloud support for a cloud governance product from scratch, and owned it from design through customer issues.',
      'Shipped full-stack features in Go and Angular.',
    ],
    color: 'accent',
  },
];

const fields = [
  ['Languages', 'Go, TypeScript, JavaScript, Python, SQL'],
  ['Cloud', 'Google Cloud, Terraform, PagerDuty'],
  ['Data and workflows', 'Temporal, PostgreSQL, Kafka, OpenSearch'],
  ['Front end', 'React, Angular, web components'],
  ['AI tooling', 'Claude Code, custom agents and skills'],
  ['School', 'Luther College, Data Science, Computer Science minor, 2015 to 2019'],
];

export function About() {
  return (
    <Frame className="full-height" heading="About" sidebar={<SiteNav current="/about/" />}>
      <section className="prose">
        <p>
          I've been at FORM since 2022. I started as an engineer, became technical lead for the image recognition
          platform, and since April 2026 I've led the team that owns it. There are six engineers on the team now, up
          from three.
        </p>
        <p>
          I'd rather hand someone a whole system to own than a stack of tickets, and then protect the time they need to
          do it well. New people on the team ship to production within their first two weeks.
        </p>
        <p>
          We build a lot with AI coding agents. I put together the shared Claude Code setup my team uses, and it's how
          we work by default now.
        </p>
        <p>Outside work I'm into genealogy and Star Trek, which explains both of my side projects.</p>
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
        <div className="jobs">
          <nav aria-label="Jobs">
            <ol className="sf-keys">
              {jobs.map(({ id, year, short, color }) => (
                <li key={id}>
                  <span className="sf-keys__number">{year}</span>
                  <a className={`sf-pill sf-role-${color}`} href={`#${id}`}>
                    {short}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="jobs__list">
            {jobs.map(({ id, title, where, intro, points, color }) => (
              <article className={`sf-wall__panel wall-${color}`} id={id} key={id}>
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
            ))}
          </div>
        </div>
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
    </Frame>
  );
}
