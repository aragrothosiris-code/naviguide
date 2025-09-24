
import React from 'react';

const thesisPoints = [
  {
    title: "🚀 Autonomous Work",
    description: "Our device works fully offline — no internet connection, no AI, and no heavy computing required. This makes it simple, reliable and energy-efficient."
  },
  {
    title: "✋ Intuitive Feedback",
    description: "Instead of sound signals, NaviGuide uses gentle vibration motors to notify about obstacles around."
  },
  {
    title: "🤝 Community-Centric Design",
    description: "Created together with the blind community, NaviGuide offers such features as easy cleaning and fall-notification systems."
  }
];

const ThesisSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-cyan-400">Our Vision</h2>
        <p className="text-lg text-slate-400 text-center max-w-3xl mx-auto mb-12">
          Obstacles at and above knee level severely limit the mobility of blind people. Our device enhances the traditional cane, reducing the risk of hazards for the user
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {thesisPoints.map((point, index) => (
            <div 
              key={index} 
              className="bg-slate-800 p-8 rounded-lg shadow-lg shadow-cyan-500/10 transform hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-2xl font-semibold text-teal-300 mb-4">{point.title}</h3>
              <p className="text-slate-400">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThesisSection;
