import React from 'react'

export default function Projects({ projects }){
  return (
    <section id="projects" className="section">
      <div className="container">
        <h3>Projects</h3>
        <div className="projects-list">
          {projects.map(p => (
            <article key={p.title} className="project-card">
              <h4>{p.title} <span className="muted">({p.tech})</span></h4>
              <p className="muted">{p.date}</p>
              <ul>{
                p.bullets.map((b,i) => <li key={i}>{b}</li>)
              }</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
