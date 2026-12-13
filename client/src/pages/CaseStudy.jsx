import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CASES, getCase } from '../data/cases'
import '../sections/Cases.css'
import './CaseStudy.css'

function Screenshot({ shot, title }) {
  if (shot.src) {
    return (
      <figure className="case-shot">
        <img src={shot.src} alt={`${title}: ${shot.caption}`} loading="lazy" />
        <figcaption>{shot.caption}</figcaption>
      </figure>
    )
  }
  return (
    <figure className="case-shot case-shot-placeholder">
      <div className="case-shot-frame" aria-hidden="true">
        <span className="jetbrains">SCREENSHOT</span>
      </div>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const item = getCase(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (item) document.title = `${item.title} | Red Stone Dev Studio`
    return () => {
      document.title = 'Red Stone Dev Studio'
    }
  }, [item])

  if (!item) {
    return (
      <main className="case-page">
        <div className="container case-container">
          <Link to="/#cases" className="case-back jetbrains">← All cases</Link>
          <h1 className="case-title bebas">Case not found</h1>
          <p className="case-lead">That case doesn’t exist, or it has moved.</p>
        </div>
      </main>
    )
  }

  const index = CASES.findIndex((c) => c.slug === item.slug)
  const next = CASES[(index + 1) % CASES.length]

  return (
    <main className="case-page">
      <div className="container case-container">
        <Link to="/#cases" className="case-back jetbrains">← All cases</Link>

        <header className="case-header">
          <div className="case-tags jetbrains">
            <span className="case-tag">{item.kind}</span>
            <span className="case-tag case-tag-status">{item.status}</span>
          </div>
          <h1 className={`case-title bebas ${item.accent}`}>{item.title}</h1>
          <p className="case-lead">{item.preview}</p>
          {item.links && (
            <div className="case-links">
              {item.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="panel-cta">
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </header>

        <section className="case-block">
          <h2 className="case-h2 jetbrains">// THE PROBLEM</h2>
          <p>{item.problem}</p>
        </section>

        <section className="case-block">
          <h2 className="case-h2 jetbrains">// WHAT WE BUILT</h2>
          {item.built.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="case-block">
          <h2 className="case-h2 jetbrains">// STACK</h2>
          <div className="panel-tech">
            {item.stack.map((t) => (
              <span className="tech-badge" key={t}>{t}</span>
            ))}
          </div>
        </section>

        <section className="case-block">
          <h2 className="case-h2 jetbrains">// RESULT</h2>
          <ul className="case-results">
            {item.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <section className="case-block">
          <h2 className="case-h2 jetbrains">// SCREENS</h2>
          <div className="case-shots">
            {item.screenshots.map((shot) => (
              <Screenshot key={shot.caption} shot={shot} title={item.title} />
            ))}
          </div>
        </section>

        <footer className="case-footer">
          <Link to="/intake" className="btn-primary">Start a project →</Link>
          {next && next.slug !== item.slug && (
            <Link to={`/cases/${next.slug}`} className="panel-cta">Next case: {next.title} →</Link>
          )}
        </footer>
      </div>
    </main>
  )
}
