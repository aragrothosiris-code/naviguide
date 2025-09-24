
import { useState, useEffect, useRef } from 'react';

export const useScrollSpy = (sectionIds: string[], options?: IntersectionObserverInit): string => {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = sectionIds.map(id => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    
    if (elements.length === 0) return;

    if (observer.current) {
      observer.current.disconnect();
    }

    const observerCallback: IntersectionObserverCallback = (entries) => {
      const intersectingEntry = entries.find(entry => entry.isIntersecting);
      if (intersectingEntry) {
        setActiveSection(intersectingEntry.target.id);
      }
    };

    const effectiveOptions = options || {
      rootMargin: '0px 0px -50% 0px',
      threshold: 0,
    };
    
    observer.current = new IntersectionObserver(observerCallback, effectiveOptions);
    
    elements.forEach(el => observer.current?.observe(el));

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [sectionIds, options]);

  return activeSection;
};
