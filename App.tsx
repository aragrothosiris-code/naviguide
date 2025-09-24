
import React from 'react';
import Header from './components/Header';
import ThesisSection from './components/ThesisSection';
import PrototypeSection from './components/PrototypeSection';
import UseCaseSection from './components/UseCaseSection';
import TractionSection from './components/TractionSection';
import TeamSection from './components/TeamSection';
import NewsletterSection from './components/NewsletterSection';
import SideNav from './components/SideNav';
import { useScrollSpy } from './hooks/useScrollSpy';

const SECTIONS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'prototype', name: 'Prototype' },
  { id: 'use-case', name: 'Use Case' },
  { id: 'traction', name: 'Partners' },
  { id: 'preorder', name: 'Pre-Order' },
  { id: 'team', name: 'Team' },
];

const App: React.FC = () => {
  const sectionIds = SECTIONS.map(s => s.id);
  const activeSectionId = useScrollSpy(sectionIds, { rootMargin: '0px 0px -80% 0px' });

  return (
    <div className="relative">
      <SideNav sections={SECTIONS} activeSectionId={activeSectionId} />
      
      <main className="h-screen overflow-y-scroll">
        <div id="home">
          <Header />
        </div>
        <div id="about">
          <ThesisSection />
        </div>
        <div id="prototype">
          <PrototypeSection />
        </div>
        <div id="use-case">
          <UseCaseSection />
        </div>
        <div id="traction">
          <TractionSection />
        </div>
        <div id="preorder">
          <NewsletterSection />
        </div>
        <div id="team">
          <TeamSection />
        </div>
      </main>
    </div>
  );
};

export default App;