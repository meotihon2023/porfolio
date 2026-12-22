import { background, jobs, person, principles, skills } from "../data/portfolio";
import ClosingRibbon from "./ClosingRibbon";
import CopyEmail from "./CopyEmail";
import Gate from "./Gate";
import ProjectChip from "./ProjectChip";

function Heading({ children }: { children: string }) {
  return (
    <div className="flex items-end gap-6">
      <h2 className="h2 shrink-0">{children}</h2>
      <div className="hatch mb-2 grow text-sign md:mb-3" aria-hidden="true" />
    </div>
  );
}

export function AiWorkflow() {
  return (
    <section id="ai" data-tone="night" className="night py-24 text-white md:py-36">
      <div className="wrap">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-end md:gap-16">
          <h2 className="h2">AI drafts. People open the gate.</h2>
          <p className="max-w-[38rem] text-lg text-haze md:text-xl">
            Since 2026, AI has been part of how I ship. I built a suite of Claude Code skills that covers my whole
            task flow, connected to Figma, ClickUp and the codebase through MCP. Try being the reviewer.
          </p>
        </div>
        <Gate />
        <ul className="mt-20 grid gap-10 md:mt-28 md:grid-cols-3 md:gap-12">
          {principles.map((p) => (
            <li key={p.title}>
              <h3 className="text-2xl font-extrabold tracking-tight">{p.title}</h3>
              <p className="mt-2 max-w-[26rem] text-lg text-haze">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" data-tone="ice" className="bg-ice py-24 md:py-36">
      <div className="wrap">
        <Heading>Experience</Heading>
        <ol className="jobs relative mt-14 grid gap-16 md:mt-20 md:gap-28">
          <li className="road" aria-hidden="true" />
          {jobs.map((j) => (
            <li key={j.company + j.period} className="relative grid gap-5 md:grid-cols-[5fr_7fr] md:gap-20">
              <span className="stop" aria-hidden="true" />
              <div className="md:sticky md:top-28 md:self-start">
                <h3 className="text-4xl font-extrabold leading-none tracking-tight md:text-5xl">{j.company}</h3>
                <p className="mt-3 text-lg font-semibold text-sign">{j.period}</p>
                {j.place && <p className="text-lg text-mute">{j.place}</p>}
              </div>
              <div>
                <p className="text-2xl font-extrabold leading-snug tracking-tight">{j.role}</p>
                {j.about && <p className="text-lg text-mute">{j.about}</p>}
                <ul className="mt-5 grid max-w-[42rem] list-disc gap-3 pl-5 text-lg leading-normal marker:text-sign">
                  {j.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {j.projects && (
                  <ul className="mt-7 flex flex-wrap gap-2.5" aria-label={`Projects at ${j.company}`}>
                    {j.projects.map((id) => (
                      <li key={id}>
                        <ProjectChip id={id} />
                      </li>
                    ))}
                  </ul>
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
    <section id="skills" data-tone="light" className="bg-paper py-24 md:py-36">
      <div className="wrap">
        <Heading>Skills</Heading>
        <dl className="mt-12 md:mt-16">
          {skills.map((g) => (
            <div key={g.group} className="grid gap-1 border-b border-line py-6 md:grid-cols-[5fr_7fr] md:gap-20 md:py-8">
              <dt className="text-2xl font-extrabold leading-tight tracking-tight text-sign">{g.group}</dt>
              <dd className="max-w-[46rem] text-xl leading-snug md:text-2xl md:leading-snug">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-20 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {background.map((b) => (
            <div key={b.label}>
              <dt className="text-mute">{b.label}</dt>
              <dd className="mt-1">
                <strong className="block text-2xl font-extrabold leading-tight tracking-tight">{b.title}</strong>
                <span className="mt-1.5 block text-balance leading-snug text-mute">{b.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" data-tone="sign" className="lit relative flex min-h-svh flex-col overflow-hidden pb-10 pt-24 text-white md:pt-36">
      <ClosingRibbon />
      <div className="wrap relative flex grow flex-col">
        <h2 className="h2 max-w-[13ch]">Hiring for front-end or full-stack work?</h2>
        <p className="mt-6 max-w-[29rem] text-lg md:text-xl">
          I’m open to roles where AI-assisted engineering is valued. Email is the quickest way to reach me.
        </p>
        <a
          href={`mailto:${person.email}`}
          className="mt-14 block w-fit max-w-full text-[clamp(1.4rem,5.6vw,5.25rem)] font-extrabold leading-tight tracking-[-0.045em] underline decoration-[0.05em] underline-offset-[0.14em] hover:text-marigold md:mt-20"
        >
          {person.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <CopyEmail email={person.email} />
          <a href={`tel:${person.phone}`} className="btn-line">Call {person.phone}</a>
          <a href={person.cv} download className="btn-line">Download CV</a>
        </div>
        <div className="grow" />
        <div className="hatch mt-16 text-white" aria-hidden="true" />
        <p className="mt-5">{person.name}, Da Nang, Vietnam</p>
      </div>
    </footer>
  );
}
