import React from 'react'

export default function Header({ name, linkedin }) {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <h1 className="logo">{name}</h1>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </div>
    </header>
  )
}
