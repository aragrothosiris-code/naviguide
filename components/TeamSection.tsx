
import React from 'react';

const teamMembers = [
  { 
    name: 'Yulia Evteeva', 
    title: 'Team lead, CustDev, Marketing', 
    imageUrl: 'https://i.postimg.cc/MKDTB0mj/image.png', 
    email: 'e.reed@naviguide.tech' 
  },
  { 
    name: 'Artem Trandofilov', 
    title: 'Engineering Systems Hardware, Low-level programming', 
    imageUrl: 'https://i.postimg.cc/Bv8QRr9x/image.png', 
    email: 'm.thorne@naviguide.tech' 
  },
  { 
    name: 'Georgii Gazaryan', 
    title: 'Engineering Systems Hardware, Designing', 
    imageUrl: 'https://i.postimg.cc/QCD89VBb/image.png', 
    email: 'a.sharma@naviguide.tech' 
  },
  {
    name: 'Timofei Kozlov',
    title: 'Engineering Systems Hardware, Electronics',
    imageUrl: 'https://i.postimg.cc/jdsqRwYq/image.png',
    email: 'l.chen@naviguide.tech'
  },
  {
    name: 'Andrei Sapronchev',
    title: 'High-level programming',
    imageUrl: 'https://i.postimg.cc/YC0pm5SJ/image.png',
    email: 's.rossi@naviguide.tech'
  },
];

const TeamSection: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-between bg-grid-slate-700/[0.2]">
      <div className="flex-grow flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-cyan-400">Our Team</h2>
          <p className="text-lg text-slate-400 text-center max-w-3xl mx-auto mb-12">
            Meet the dedicated individuals turning the vision of NaviGuide into reality. We are passionate about creating a more accessible world and welcome your feedback and ideas.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="
        w-full sm:w-1/3 lg:w-1/3
        max-w-sm
        bg-slate-800 rounded-lg shadow-lg p-8 flex flex-col items-center text-center
        transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300
      ">
                <img className="w-32 h-32 rounded-full object-cover ring-4 ring-slate-700" src={member.imageUrl} alt={`Portrait of ${member.name}`} />
                <div className="flex-grow mt-4">
                  <h3 className="text-xl font-semibold text-teal-300">{member.name}</h3>
                  <p className="text-slate-400 mt-1">{member.title}</p>
                </div>
                <a 
                  href={`mailto:${member.email}`} 
                  className="mt-6 inline-block text-sm px-6 py-2 bg-slate-700 text-cyan-400 rounded-full hover:bg-cyan-500 hover:text-slate-900 font-semibold transition-colors duration-300"
                >
                  Provide Feedback
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <footer className="w-full mx-auto text-center pt-12 pb-8 px-4">
        <div className="space-x-2 sm:space-x-6">
            <a href="mailto:contact@naviguide.tech" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">contact@naviguide.tech</a>
            <span className="text-slate-600">|</span>
            <a href="tel:+1234567890" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">(123) 456-7890</a>
        </div>
        <div className="mt-8 border-t border-slate-700 pt-8 text-slate-500">
            <p>&copy; {new Date().getFullYear()} NaviGuide. All Rights Reserved.</p>
        </div>
      </footer>
      
      <style>{`
        .bg-grid-slate-700\\[\\[0\\.2\\]] {
            background-image: linear-gradient(to right, rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 116, 139, 0.1) 1px, transparent 1px);
            background-size: 2rem 2rem;
        }
      `}</style>
    </section>
  );
};

export default TeamSection;