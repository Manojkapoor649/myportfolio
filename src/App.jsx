import React, { lazy, Suspense } from 'react';
import './App.css';
import heroImage from './assets/hero.png';

const AboutME = lazy(() => import('./AboutMe'));
const Project = lazy(() => import('./Projects'));
const Skills = lazy(() => import('./Skills'));
const Resume = lazy(() => import('./Resume'));
const Contact = lazy(() => import('./Contact'));

const SectionFallback = () => <div className="section-loading">Loading section…</div>;

function App() {
  return (
    <div className="portfolio-app">
      <header className="hero">
        <nav className="top-nav">
          <a href="#about" className="brand">Manoj Kapoor</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">Full-Stack Developer</p>
            <h1>Building modern web experiences that look great and perform fast.</h1>
            <p>
              I create responsive React interfaces, thoughtful user journeys, and polished digital products for startups and personal brands.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">See Projects</a>
              <a className="btn btn-secondary" href="#contact">Let&apos;s Connect</a>
            </div>
          </div>

          <div className="hero-visual">
            {/* <img src={heroImage} alt="Illustration of a developer working on a laptop" loading="lazy" /> */}
          </div>
        </div>
      </header>

      <main className="page-content">
        <Suspense fallback={<SectionFallback />}>
          <section id="about" className="section">
            <AboutME />
          </section>
          <section id="projects" className="section">
            <Project />
          </section>
          <section id="skills" className="section">
            <Skills />
          </section>
          <section id="resume" className="section">
            <Resume />
          </section>
          <section id="contact" className="section">
            <Contact />
          </section>
        </Suspense>
      </main>
    </div>
  );
}

export default App;