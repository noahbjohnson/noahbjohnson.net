import { ExternalLink, Frame, SiteNav } from '../Frame';

const stories = [
  {
    heading: 'Moving image recognition to Temporal',
    text: 'My team moved our image pipeline onto Temporal in 2026. It handles about 25 million images a month, and a typical one now takes about 10 seconds, half what it used to.',
    color: 'secondary',
  },
  {
    heading: 'An API built for traffic spikes',
    text: "I designed FORM's external image recognition API and led the build. Traffic can jump 100x, so we worked with Google Cloud's engineers to check that it would hold up.",
    color: 'tertiary',
  },
  {
    heading: 'A database move with no downtime',
    text: "I moved FORM's reporting app from NoSQL to Postgres. We lost no data and never took it offline, not even for a maintenance window.",
    color: 'accent',
  },
];

const projects = [
  {
    name: 'Genealogix',
    image: '/genealogix.webp',
    text: "An open standard and Go command line tool for family history research. Your records are plain text files in Git, so you can read them anywhere and see every change. I created it and I'm the lead maintainer.",
    website: 'https://genealogix.io',
    github: 'https://github.com/genealogix/glx',
  },
  {
    name: 'Sweepframe',
    image: '/sweepframe.webp',
    text: "A UI library that borrows the look of the computer screens in Star Trek. It's CSS and web components in TypeScript, with React support. I made it, and this site runs on it.",
    website: 'https://sweepframe.dev',
    github: 'https://github.com/noahbjohnson/sweepframe',
  },
];

function Intro() {
  return (
    <div className="intro">
      <div>
        <p className="opening">I lead an engineering team, and I still build things.</p>
        <p>
          I run the image recognition platform team at FORM. I was an engineer on that platform first, and I built a lot
          of what the team now looks after. On my own time I make open source software, mostly for genealogy and for
          fun.
        </p>
        <div className="pills">
          <ExternalLink className="sf-pill sf-role-primary" href="/resume/resume.pdf">
            Resume (PDF)
          </ExternalLink>
          <a className="sf-pill sf-role-secondary" href="/about/">
            More about me
          </a>
          <a className="sf-pill sf-role-tertiary" href="mailto:noah@noahbjohnson.net">
            Email me
          </a>
        </div>
      </div>
      <div className="record">
        <img src="/avatar.webp" alt="Illustrated portrait of Noah B. Johnson" width="104" height="104" />
        <dl className="sf-fields">
          <dt>Job</dt>
          <dd>Engineering lead, FORM</dd>
          <dt>Home</dt>
          <dd>Madison, Wisconsin</dd>
          <dt>Works in</dt>
          <dd>Go, TypeScript, Google Cloud</dd>
          <dt>Makes</dt>
          <dd>Genealogix, Sweepframe</dd>
        </dl>
      </div>
    </div>
  );
}

export function Home() {
  return (
    <div className="sf-split">
      <Frame className="upper" heading="Noah B. Johnson" sidebar={<SiteNav current="/" />}>
        <Intro />
      </Frame>

      <Frame>
        <section>
          <h2>Things I've worked on</h2>
          <div className="sf-wall">
            <div className="sf-wall__bar" aria-hidden="true">
              <span />
              <span className="sf-role-secondary wide" />
              <span className="sf-role-tertiary" />
            </div>
            <div className="sf-wall__panels">
              {stories.map(({ heading, text, color }) => (
                <article className={`sf-wall__panel wall-${color}`} key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="sf-wall__bar" aria-hidden="true">
              <span className="sf-role-tertiary" />
              <span className="sf-role-secondary wide" />
              <span />
            </div>
          </div>
        </section>

        <section>
          <h2>Things I make on my own time</h2>
          <div className="projects">
            {projects.map(({ name, image, text, website, github }) => (
              <article key={name}>
                <figure className="sf-viewport">
                  <div className="sf-viewport__window">
                    <img src={image} alt={`${name} website`} width="1120" height="630" loading="lazy" />
                  </div>
                </figure>
                <h3>{name}</h3>
                <p>{text}</p>
                <p className="links">
                  <ExternalLink href={website}>Website</ExternalLink> <ExternalLink href={github}>GitHub</ExternalLink>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Say hi</h2>
          <p>Email is the best way to reach me.</p>
          <div className="pills">
            <a className="sf-pill sf-role-primary address" href="mailto:noah@noahbjohnson.net">
              noah@noahbjohnson.net
            </a>
            <ExternalLink className="sf-pill sf-role-tertiary" href="https://www.linkedin.com/in/noahbjohnson">
              LinkedIn
            </ExternalLink>
            <ExternalLink className="sf-pill sf-role-tertiary" href="https://github.com/noahbjohnson">
              GitHub
            </ExternalLink>
          </div>
        </section>
      </Frame>
    </div>
  );
}
