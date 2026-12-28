import { articles, contact, figures, jobs, projects, skills, stack, careerStart, careerEnd } from './data';
import { CountUp } from './components/CountUp';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ProjectCard } from './components/ProjectCard';
import { Reveal } from './components/Reveal';
import { ScrollProgress } from './components/ScrollProgress';
import { TimeBar } from './components/TimeBar';

const total = careerEnd - careerStart;
const pct = (n: number) => Number(((n / total) * 100).toFixed(1));

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <nav>
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Back to top">IO</a>
          <ul>
            <li><a href="#work">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#writing">Writing</a></li>
          </ul>
          <div className="right">
            <a className="btn" href={contact.github}>GitHub</a>
            <a className="btn dark" href="#contact">Get in touch</a>
          </div>
        </div>
      </nav>

      <Hero />
      <Marquee items={stack} />

      <section className="band quote" aria-label="How I work">
        <div className="wrap">
          <Reveal>
            <blockquote>
              &ldquo;I treat a model&apos;s output like user input. It gets validated before it touches real data, and the system around it is built to fail safely.&rdquo;
              <footer>How I build AI features</footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="box big"><CountUp value={7} suffix=" yrs" /><span>building backends, since September 2019</span></div>
          </Reveal>
        </div>
        <div className="wrap figs">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="box fig">
              <CountUp value={f.value} suffix={f.suffix} /><span>{f.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band work" id="work">
        <div className="wrap">
          <Reveal className="head">
            <h2>Explore what I&apos;ve built.<span className="dim">Most of it runs inside employers&apos; products.</span></h2>
          </Reveal>
          <div className="grid">
            {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
          </div>
        </div>
      </section>

      <section className="band" id="experience">
        <div className="wrap">
          <Reveal className="head"><h2>Experience<span className="dim">Commerce, EdTech, identity and healthcare.</span></h2></Reveal>
          <div className="rows">
            {jobs.map((j, i) => (
              <Reveal key={j.co} delay={i * 0.05}>
                <article className="box row">
                  <div className="when">{j.when}</div>
                  <div>
                    <h3>{j.role} <span>at {j.co}</span></h3>
                    <p>{j.text}</p>
                    <TimeBar left={pct(j.from - careerStart)} width={pct(j.to - j.from)} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="skills" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="head"><h2>What I work with<span className="dim">Strongest in TypeScript, PHP and Python on PostgreSQL.</span></h2></Reveal>
          <div className="skills">
            {skills.map(([h, list], i) => (
              <Reveal key={h} delay={(i % 3) * 0.08} className="box skill">
                <h3>{h}</h3>
                <div className="tags">{list.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="writing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="head"><h2>Writing<span className="dim">Notes from building things, on Medium.</span></h2></Reveal>
          <div className="articles">
            {articles.map((a, i) => (
              <Reveal key={a.url} delay={i * 0.08}>
                <a className="box article" href={a.url} target="_blank" rel="noopener noreferrer">
                  <div className="cover" style={{ background: a.color }}>
                    <b aria-hidden="true">0{i + 1}</b>
                    <span>{a.tags[0]}</span>
                  </div>
                  <div className="txt">
                    <h3>{a.title}</h3>
                    <p>{a.blurb}</p>
                    <div className="tags">{a.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                    <div className="meta2"><span>{a.date} · {a.read}</span><span className="go">Read →</span></div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="more"><a className="btn" href={contact.medium} target="_blank" rel="noopener noreferrer">All articles on Medium</a></Reveal>
        </div>
      </section>

      <section className="band cta" id="contact">
        <div className="wrap">
          <Reveal>
            <h2>Let&apos;s build something that holds up</h2>
            <p>I&apos;m looking for remote backend, full stack and AI engineering roles, and I can overlap with US Eastern hours.</p>
          </Reveal>
          <Reveal delay={0.1} className="btns">
            <a className="btn dark" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="btn" href={contact.linkedin}>LinkedIn</a>
          </Reveal>
        </div>
      </section>

      <footer className="site">
        <div className="wrap">
          <div className="brand">Ifeoluwa Dorcas Oluwafemi</div>
          <div><h4>Work</h4><ul><li><a href="#work">Projects</a></li><li><a href="#experience">Experience</a></li><li><a href="#skills">Skills</a></li></ul></div>
          <div><h4>Code</h4><ul><li><a href={contact.github}>GitHub</a></li><li><a href={contact.shop}>Threadline MCP shop</a></li><li><a href={contact.medium}>Medium</a></li></ul></div>
          <div><h4>Contact</h4><ul><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.linkedin}>LinkedIn</a></li></ul></div>
          <div className="base">Backend and AI engineer · Lagos, Nigeria · UTC+1</div>
        </div>
      </footer>
    </>
  );
}
