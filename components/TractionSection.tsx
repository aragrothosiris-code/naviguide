
import React from 'react';
import logo from "./logo.png"
const partners = [
  { 
    name: "Dorogomilovsky Moscow Society of the Blind", 
    logoUrl: "https://www.vos.org.ru/templates/vos_new/images/logo.png",
    quote: "A local organization supporting blind and visually impaired people through community programs, education, and accessibility initiatives."
  },
  { 
    name: "The local charity fund “Regain your Eyesight”", 
    logoUrl: "https://blindhelp.org/wp-content/themes/blindFond/assets/img/logo.png",
    quote: "A non-profit foundation that provides assistance to people with vision impairments and supports innovative projects aimed at rehabilitation and accessibility."
  },
  { 
    name: "Ministry of Health of the Russian Federation", 
    logoUrl: logo,
    quote: "The federal government body responsible for public health policy, healthcare regulation, and the development of medical and social support programs across Russia."
  },
];

const TractionSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-cyan-400 mb-4">Trusted By</h2>
        <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto">
          We are proud to collaborate with leading organizations and government bodies to push the boundaries of assistive technology.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="
              w-full sm:w-1/4 lg:w-1/4
              max-w-sm
              bg-slate-800 rounded-lg shadow-lg p-8 flex flex-col items-center text-center
              transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300
            ">
              <img 
                src={`${partner.logoUrl}?grayscale`} 
                alt={partner.name}
                className="max-h-12 w-auto object-contain filter grayscale-20 hover:grayscale-0 transition-all duration-300"
              />
              <blockquote className="mt-6 text-slate-400 italic flex-grow">
                <p>"{partner.quote}"</p>
              </blockquote>
              <footer className="mt-4 font-bold text-teal-300">
                - {partner.name}
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TractionSection;