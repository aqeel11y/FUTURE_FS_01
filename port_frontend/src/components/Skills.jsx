import React from 'react'

export default function Skills({ skills }){
  return (
    <section id="skills" className="section">
      <div className="container">
        <h3>Skills</h3>
        <div className="skill-grid">
          <div>
            <h4>Languages</h4>
            <ul>{skills.languages.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h4>Tools</h4>
            <ul>{skills.tools.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
