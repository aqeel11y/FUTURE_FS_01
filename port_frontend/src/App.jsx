import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ResumeSection from './components/ResumeSection'
import Contact from './components/Contact'
import Footer from './components/Footer'
import resume from './data/resume'

export default function App() {
  return (
    <>
      <Header name={resume.name} linkedin={resume.linkedin} />
      <main className="container">
        <Hero name={resume.name} title="Frontend Developer & IT Student" location={resume.location} />
        <About />
        <Skills skills={resume.skills} />
        <Projects projects={resume.projects} />
        <ResumeSection education={resume.education} certifications={resume.certifications} extracurricular={resume.extracurricular} />
        <Contact email={resume.email} phone={resume.phone} />
      </main>
      <Footer />
    </>
  )
}
