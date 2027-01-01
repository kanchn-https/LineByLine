import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero page-container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Understand your code.<br />Practise your viva.</h1>
        <p>
          Explore your own Python repository, understand how it works, and
          prepare for vivas and interviews with AI.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/login">Get started</Link>
          <Link className="button button-secondary" to="/about">How it works</Link>
        </div>
      </div>
      <div className="hero-preview" aria-hidden="true">
        <div className="preview-toolbar">
          <span className="preview-dot" />
          <span className="preview-dot" />
          <span className="preview-dot" />
          <span className="preview-file">main.py</span>
        </div>
        <div className="preview-body">
          <div className="preview-tree">
            <span>my-project/</span>
            <span className="preview-selected">main.py</span>
            <span>utils.py</span>
            <span>README.md</span>
          </div>
          <div className="preview-content">
            <div className="preview-panel preview-code">
              <span className="preview-label">PYTHON</span>
              <code>def add_student(name):</code>
              <code>&nbsp;&nbsp;return name</code>
            </div>
            <div className="preview-panel">
              <span className="preview-label">AI EXPLANATION</span>
              <span className="preview-line" />
              <span className="preview-line preview-line-short" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
