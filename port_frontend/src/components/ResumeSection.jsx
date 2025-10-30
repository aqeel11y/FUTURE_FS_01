import React from 'react'

export default function ResumeSection({ education, certifications, extracurricular }){
  return (
    <section id="resume" className="section">
      <div className="container">
        <h3>Education & Certifications</h3>
        <div className="education">
          {education.map((ed, i) => (
            <div key={i} className="edu-item">
              <h4>{ed.school} <span className="muted">({ed.years})</span></h4>
              <p>{ed.degree} — {ed.details}</p>
            </div>
          ))}
        </div>

        <h4>Certifications</h4>
        <ul>{certifications.map((c,i) => <li key={i}>{c}</li>)}</ul>

        <h4>Leadership & Activities</h4>
        <ul>{extracurricular.map((e,i) => <li key={i}>{e}</li>)}</ul>
      </div>
    </section>
  )
}
