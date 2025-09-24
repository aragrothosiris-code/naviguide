
import React from 'react';

interface SideNavProps {
  sections: { id: string; name: string }[];
  activeSectionId: string;
}

const SideNav: React.FC<SideNavProps> = ({ sections, activeSectionId }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="hidden md:block fixed top-1/2 right-4 left-auto md:left-8 md:right-auto transform -translate-y-1/2 z-50">
      <ul className="space-y-4">
        {sections.map(section => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(e) => handleNavClick(e, section.id)}
              className="group flex items-center space-x-3 transition-all duration-300"
            >
              <div
                className={`w-3 h-3 rounded-full border-2 border-cyan-400 transition-all duration-300 group-hover:bg-cyan-400 group-hover:scale-125 ${
                  activeSectionId === section.id ? 'bg-cyan-400 scale-150' : 'bg-slate-900'
                }`}
              ></div>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SideNav;