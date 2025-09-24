
import React from 'react';

import Video from "./video.mp4";

const UseCaseSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 min-h-screen flex items-center justify-center bg-grid-slate-700/[0.2]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4 text-cyan-400">Real-World Navigation</h2>
        <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto">
          See NaviGuide in action. From busy city streets to quiet park paths, our device provides constant support for safe guidance.
        </p>
        <div className="aspect-w-16 aspect-h-9 bg-slate-800 rounded-lg shadow-2xl shadow-cyan-500/20 overflow-hidden flex items-center justify-center">
          <video
            src={Video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
       <style>{`
        .bg-grid-slate-700\\[\\[0\\.2\\]] {
            background-image: linear-gradient(to right, rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 116, 139, 0.1) 1px, transparent 1px);
            background-size: 2rem 2rem;
        }
      `}</style>
    </section>
  );
};

export default UseCaseSection;