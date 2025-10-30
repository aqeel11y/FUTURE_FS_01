import React from 'react'

export default function Hero({ name, title, location }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <h2>Hi, I'm {name}</h2>
          <p className="lead">{title} — {location}</p>
          <p>I build responsive web pages and simple web apps. Currently pursuing B.Tech in IT (CBIT).</p>
        </div>
      </div>
    </section>
  )
}
