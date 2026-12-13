import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CASES } from '../data/cases'
import './Cases.css'

// Canvas animation for Panel 1 — Data Stream
function DataStreamCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cp1 = canvasRef.current
    if (!cp1) return
    const cx1 = cp1.getContext('2d')
    let cw1 = (cp1.width = 400)
    let ch1 = (cp1.height = 300)
    let cp1_parts = []
    for (let i = 0; i < 30; i++) {
      cp1_parts.push({ x: Math.random() * cw1, y: Math.random() * ch1, vx: Math.random() * 2 + 1 })
    }
    let rafId
    const renderP1 = () => {
      cx1.fillStyle = 'rgba(10,10,15,0.2)'
      cx1.fillRect(0, 0, cw1, ch1)
      cp1_parts.forEach((p) => {
        p.x += p.vx
        if (p.x > cw1) p.x = -10
        cx1.fillStyle = p.x > cw1 / 2 ? '#F39C12' : '#E74C3C'
        cx1.fillRect(p.x, p.y, 4, 4)
      })
      rafId = requestAnimationFrame(renderP1)
    }
    renderP1()
    return () => cancelAnimationFrame(rafId)
  }, [])

  return <canvas className="data-stream-canvas" ref={canvasRef} />
}

// Animation 2 — Reactive Pulse (CSS-driven, no canvas needed)
function ReactivePulse() {
  return (
    <div className="reactive-pulse">
      <div className="orbit-dot orb-1" />
      <div className="orbit-dot orb-2" />
      <div className="orbit-dot orb-3" />
    </div>
  )
}

// Animation 3 — Grid Rise
function GridRise() {
  const cells = []
  for (let i = 0; i < 100; i++) {
    cells.push(
      <div className="grid-cell" key={i}>
        <div className="grid-node" style={{ transitionDelay: `${(Math.random() * 0.5).toFixed(2)}s` }} />
      </div>
    )
  }
  return (
    <div className="grid-rise-container">
      <div className="grid-rise">{cells}</div>
    </div>
  )
}

// Animation 4 — Glass Cards
function GlassCards() {
  return (
    <div className="glass-cards">
      <div className="g-card">
        <div className="g-bar" style={{ height: '30%' }} />
        <div className="g-bar" style={{ height: '60%' }} />
        <div className="g-bar" style={{ height: '80%' }} />
      </div>
      <div className="g-card">
        <div className="g-bar" style={{ height: '50%' }} />
        <div className="g-bar" style={{ height: '30%' }} />
        <div className="g-bar" style={{ height: '70%' }} />
      </div>
      <div className="g-card">
        <div className="g-bar" style={{ height: '20%' }} />
        <div className="g-bar" style={{ height: '90%' }} />
        <div className="g-bar" style={{ height: '40%' }} />
      </div>
    </div>
  )
}

// Animation 5 — Neural Link (SVG)
function NeuralLink() {
  return (
    <svg className="neural-link" viewBox="0 0 200 200">
      <polygon points="100,20 180,80 150,180 50,180 20,80" className="nc-edge" />
      <line x1="100" y1="20" x2="150" y2="180" className="nc-edge" />
      <line x1="100" y1="20" x2="50" y2="180" className="nc-edge" />
      <line x1="180" y1="80" x2="50" y2="180" className="nc-edge" />
      <line x1="180" y1="80" x2="20" y2="80" className="nc-edge" />
      <line x1="150" y1="180" x2="20" y2="80" className="nc-edge" />
      <circle cx="100" cy="20" r="10" className="nc-node" />
      <circle cx="180" cy="80" r="10" className="nc-node" />
      <circle cx="150" cy="180" r="10" className="nc-node" />
      <circle cx="50" cy="180" r="10" className="nc-node" />
      <circle cx="20" cy="80" r="10" className="nc-node" />
      <circle cx="100" cy="20" r="0" className="pulse-circle" />
    </svg>
  )
}

const ANIMATIONS = {
  stream: DataStreamCanvas,
  pulse: ReactivePulse,
  grid: GridRise,
  cards: GlassCards,
  network: NeuralLink,
}

function Panel({ item, index, isOpen, onToggle }) {
  const Animation = ANIMATIONS[item.animation] || GridRise
  const panelId = `case-panel-${item.slug}`
  return (
    <div className={`panel${isOpen ? ' open' : ''}`}>
      <div
        className="panel-header"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(index)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle(index)
          }
        }}
      >
        <div className="panel-title-group">
          <span className={`panel-title ${item.accent}`}>{item.title}</span>
          <span className="panel-preview-text">{item.preview}</span>
        </div>
        <div className="panel-toggle">{isOpen ? 'Collapse −' : 'Expand +'}</div>
      </div>
      <div className="panel-content" id={panelId}>
        <div className="panel-inner">
          <div className="panel-animation">{isOpen && <Animation />}</div>
          <div className="panel-details">
            <div className="panel-meta">
              <div className="panel-meta-row">
                <div className="panel-meta-label">Type</div>
                <div className="panel-meta-value">{item.kind}</div>
              </div>
              <div className="panel-meta-row">
                <div className="panel-meta-label">Status</div>
                <div className="panel-meta-value">{item.status}</div>
              </div>
              <div className="panel-meta-row">
                <div className="panel-meta-label">Problem</div>
                <div className="panel-meta-value">{item.problem}</div>
              </div>
              <div className="panel-meta-row">
                <div className="panel-meta-label">What we built</div>
                <div className="panel-meta-value">{item.built[0]}</div>
              </div>
              <div className="panel-meta-row">
                <div className="panel-meta-label">Tech</div>
                <div className="panel-meta-value">
                  <div className="panel-tech">
                    {item.stack.map((t) => (
                      <span className="tech-badge" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <ul className="panel-result">
              {item.results.slice(0, 2).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="panel-actions">
              <Link to={`/cases/${item.slug}`} className="panel-cta">Read the full case →</Link>
              <Link to="/intake" className="panel-cta panel-cta-muted">Build something similar →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Cases() {
  const [openPanel, setOpenPanel] = useState(null)

  const handleToggle = (index) => {
    setOpenPanel((prev) => (prev === index ? null : index))
  }

  return (
    <section className="deep-dives section-padding cases-section" id="cases">
      <div className="watermark jetbrains">04</div>
      <div className="container relative">
        <div className="section-header">
          <div className="section-label text-gold jetbrains">// RECENT WORK</div>
          <h2 className="section-title bebas">SEE THE SYSTEMS WE BUILD</h2>
          <p className="section-sub text-muted">
            A few things we built this year. Some are our own products, some are client work, shown without client names or data.
          </p>
        </div>

        <div className="panel-container">
          {CASES.map((item, i) => (
            <Panel
              key={item.slug}
              item={item}
              index={i}
              isOpen={openPanel === i}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
