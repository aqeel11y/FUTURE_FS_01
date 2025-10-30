import React from 'react'
import resume from '../data/resume'

export default function About(){
  return (
    <section id="about" className="section">
      <div className="container">
        <h3>About</h3>
        <p>
          I'm an Information Technology student at Chaitanya Bharathi Institute of Technology,
          passionate about frontend development, UI/UX design, and building practical web projects.
        </p>
        <ul>
          <li>Email: <a href={`mailto:${resume.email}`}>{resume.email}</a></li>
          <li>Phone: {resume.phone}</li>
        </ul>
      </div>
    </section>
  )
}
