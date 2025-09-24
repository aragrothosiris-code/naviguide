import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <div>
          <h3 className="text-3xl font-bold text-cyan-400">NaviGuide</h3>
          <p className="mt-4 text-slate-400">
            123 Innovation Drive, Tech City, 12345
          </p>
          <div className="mt-4 space-x-6">
             <a href="mailto:contact@naviguide.tech" className="text-slate-400 hover:text-cyan-400 transition-colors">contact@naviguide.tech</a>
             <span className="text-slate-600">|</span>
             <a href="tel:+1234567890" className="text-slate-400 hover:text-cyan-400 transition-colors">(123) 456-7890</a>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} NaviGuide. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
