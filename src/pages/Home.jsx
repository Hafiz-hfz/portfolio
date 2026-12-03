import React from 'react';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Skills from '../sections/Skills.jsx';
import Projects from '../sections/Projects.jsx';
import Timeline from '../sections/Timeline.jsx';

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
    </main>
  );
}
