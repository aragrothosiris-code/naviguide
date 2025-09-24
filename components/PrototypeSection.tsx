
import React, { useState, useEffect, useRef, useCallback } from 'react';

const features = [
  { id: 1, pos: { x: 19, y: 15 }, title: "Scarf for Wearing", description: "The main attachment component for the batteries, device, and motors." },
  { id: 2, pos: { x: 55, y: 42 }, title: "Infrared Sensors", description: "Two sensors estimate the distance to obstacles." },
  { id: 3, pos: { x: 61, y: 55 }, title: "Self-Cleaning Lenses", description: "The device can detect water or snow blocking the sensors and cleans itself by rotating the lenses." },
  { id: 4, pos: { x: 57, y: 85 }, title: "Vibration Motors for Feedback", description: "Four vibration motors notify the user about the direction of obstacles." },
];

interface LineCoord {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  id: number;
}

const PrototypeSection: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [lines, setLines] = useState<LineCoord[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const descRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const calculateLines = useCallback(() => {
    if (isMobile || !imageRef.current || !gridRef.current) return;
    
    const imageRect = imageRef.current.getBoundingClientRect();
    const gridRect = gridRef.current.getBoundingClientRect();

    const newLines = features.map((feature, index) => {
      const descEl = descRefs.current[index];
      if (!descEl) return null;

      const descRect = descEl.getBoundingClientRect();
      
      const x1 = (imageRect.left - gridRect.left) + (imageRect.width * feature.pos.x / 100);
      const y1 = (imageRect.top - gridRect.top) + (imageRect.height * feature.pos.y / 100);
      
      const x2 = descRect.left - gridRect.left;
      const y2 = (descRect.top - gridRect.top) + descRect.height / 2;

      return { x1, y1, x2, y2, id: feature.id };
    }).filter((line): line is LineCoord => line !== null);

    setLines(newLines);
  }, [isMobile]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setIsRevealed(true);
    }, { threshold: 0.5 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const imageContainer = imageContainerRef.current;
    if (isRevealed && imageContainer) {
        const handleTransitionEnd = (event: TransitionEvent) => {
            if (event.propertyName === 'opacity') {
                calculateLines();
                imageContainer.removeEventListener('transitionend', handleTransitionEnd);
            }
        };
        imageContainer.addEventListener('transitionend', handleTransitionEnd);
        window.addEventListener('resize', calculateLines);

        return () => {
            imageContainer?.removeEventListener('transitionend', handleTransitionEnd);
            window.removeEventListener('resize', calculateLines);
        };
    }
  }, [isRevealed, calculateLines]);

  const handlePointInteraction = (id: number | null) => {
    if (!isMobile) setHoveredId(id);
  };
  
  const handlePointClick = (index: number) => {
    if (isMobile) {
      const featureId = features[index].id;
      setHoveredId(featureId);
      descRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => setHoveredId(null), 2000);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">The NaviGuide Device</h2>
        <div ref={gridRef} className="relative grid md:grid-cols-2 gap-8 items-center">
          <div ref={imageContainerRef} className={`relative transition-all duration-300 md:col-start-1 md:row-start-1 ${isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <img 
              ref={imageRef}
              src="https://i.postimg.cc/Jngy3mhf/f5c0ffa8-2255-43df-9ba3-4b0b98f3ee09-1.png" 
              alt="NaviGuide Prototype"
              className="rounded-lg shadow-2xl shadow-cyan-500/20 w-full"
              onLoad={calculateLines}
            />
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`absolute w-4 h-4 rounded-full border-2 border-slate-900 ring-2 transition-all duration-200 ${isMobile ? 'cursor-pointer' : ''} ${isRevealed ? 'opacity-100' : 'opacity-0'} ${hoveredId === feature.id ? 'bg-blue-500 ring-blue-500 scale-150' : 'bg-slate-500 ring-slate-500'}`}
                style={{
                  top: `${feature.pos.y}%`,
                  left: `${feature.pos.x}%`,
                  transform: 'translate(-50%, -50%)',
                  transitionDelay: `${0.1 + feature.id * 0.05}s`
                }}
                onMouseEnter={() => handlePointInteraction(feature.id)}
                onMouseLeave={() => handlePointInteraction(null)}
                onClick={() => handlePointClick(index)}
              />
            ))}
          </div>

          <div className={`space-y-6 relative z-20 mt-8 md:mt-0 md:col-start-2 md:row-start-1`}>
            {features.map((feature, index) => (
              <div 
                key={feature.id}
                ref={el => { descRefs.current[index] = el; }}
                className={`bg-slate-800 p-4 rounded-lg transition-all duration-200 transform hover:-translate-y-1 hover:scale-105 hover:bg-slate-700 hover:shadow-xl hover:shadow-blue-500/20 ${isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'} ${hoveredId === feature.id ? 'ring-2 ring-blue-500' : ''}`}
                style={{ transitionDelay: `${0.15 + index * 0.05}s` }}
                onMouseEnter={() => handlePointInteraction(feature.id)}
                onMouseLeave={() => handlePointInteraction(null)}
              >
                <h3 className="text-xl font-semibold text-teal-300">{feature.title}</h3>
                <p className="text-slate-400 mt-1">{feature.description}</p>
              </div>
            ))}
          </div>

          {!isMobile && (
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
              {lines.map((line, index) => (
                  <line
                      key={line.id}
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                      stroke={hoveredId === line.id ? 'rgb(59, 130, 246)' : 'rgba(100, 116, 139, 0.7)'}
                      strokeWidth={hoveredId === line.id ? 4 : 2}
                      className="transition-[stroke-dashoffset,stroke,stroke-width] duration-300"
                      strokeDasharray="2000"
                      strokeDashoffset={isRevealed ? 0 : 2000}
                      style={{transitionDelay: `${0.2 + index * 0.05}s`}}
                  />
              ))}
            </svg>
          )}
        </div>
      </div>
    </section>
  );
};

export default PrototypeSection;