import React from 'react';

interface SectionIndicatorProps {
  sectionName: string;
}

const SectionIndicator: React.FC<SectionIndicatorProps> = ({ sectionName }) => {
  return (
    <div className="fixed top-4 right-4 md:top-8 md:right-8 z-50 px-4 py-2 md:px-6 md:py-3 bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-full text-cyan-400 font-bold tracking-wider text-lg md:text-xl transition-all duration-300">
      {sectionName}
    </div>
  );
};

export default SectionIndicator;