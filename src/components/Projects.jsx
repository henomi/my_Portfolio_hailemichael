import Reveal from './Reveal'
import { projects } from '../data/portfolio'


function EateryVisual() {
  
  return (

    <img src="/Adis eatery.png"  />

  )
}

function ServiceOpsVisual() {
  const workOrders = [
    ['WO-1042', 'HVAC maintenance', 'Assigned'],
    ['WO-1043', 'Lift inspection', 'In progress'],
    ['WO-1044', 'Generator repair', 'Scheduled'],
  ]
  return (
    <div className="w-64 overflow-hidden rounded-xl border border-line bg-bg shadow-lg shadow-black/10">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="text-[10px] font-semibold text-muted">Simbatech ServiceOps</span>
      </div>
      <div className="p-3">
      <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold">Work orders</span>
          <span className="rounded-md bg-accent px-2 py-1 text-[11px] font-medium text-on-accent">+ New</span>
      </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-md border border-line p-2">
            <p className="text-[9px] text-muted">Open</p>
            <p className="mt-1 text-sm font-bold">18</p>
          </div>
          <div className="rounded-md border border-line p-2">
            <p className="text-[9px] text-muted">Active</p>
            <p className="mt-1 text-sm font-bold">7</p>
          </div>
          <div className="rounded-md border border-line p-2">
            <p className="text-[9px] text-muted">SLA</p>
            <p className="mt-1 text-sm font-bold text-accent">96%</p>
          </div>
        </div>
      <ul className="mt-2 divide-y divide-line text-xs">
          {workOrders.map(([id, task, status]) => (
            <li key={id} className="flex items-center gap-2 py-2">
              <span className="h-6 w-1 rounded-full bg-accent/70" />
              <span className="flex-1">
                <span className="block font-medium">{task}</span>
                <span className="text-[9px] text-muted">{id}</span>
              </span>
              <span className="text-[9px] text-muted">{status}</span>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

const visuals = { eatery: EateryVisual, serviceOps: ServiceOpsVisual }

function LinkButton({ href, children }) {
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-ghost py-2">
      {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="section-title">Projects</h2>
        <p className="mt-3 max-w-xl text-muted">Two projects I built to practise real application features, not just layouts.</p>

        <div className="mt-12 space-y-8">
          {projects.map((p, i) => {
            const Visual = visuals[p.visual]
            const flip = i % 2 === 1
            return (
              <Reveal key={p.id}>
                <article className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/60 md:grid-cols-5">
                  <div
                    className={`grid place-items-center bg-bg/60 p-8 md:col-span-2 ${flip ? 'md:order-2' : ''}`}
                    aria-hidden="true"
                  >
                    <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
                      {Visual && <Visual />}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 md:col-span-3">
                    <p className="text-sm text-muted">{p.kind}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>

                    <ul className="mt-4 space-y-2 text-sm">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <LinkButton href={p.repo}>View code</LinkButton>
                      <LinkButton href={p.live}>Live demo</LinkButton>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
