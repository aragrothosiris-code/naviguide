
import React, { useState } from 'react';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const clearMessages = () => {
    setMessage('');
    setError('');
  };

  const handleSubmit = (action: 'pre-order' | 'subscribe') => {
    clearMessages();
    if (!email || !email.includes('@')) {
      setError("Please enter a valid email address.");
      setTimeout(clearMessages, 3000);
      return;
    }

    if (action === 'pre-order') {
      setMessage(`Thank you! Pre-order confirmation will be sent to ${email}.`);
    } else {
      setMessage(`You've been subscribed with ${email}. Welcome!`);
    }
    
    setEmail('');
    setTimeout(clearMessages, 5000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-3xl mx-auto text-center w-full">
        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-200">
          Get Early Access
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          Be among the first to experience NaviGuide. Pre-order now to secure your device from the first batch and receive exclusive updates. Or, join our newsletter to follow our journey.
        </p>
        
        <form className="mt-10 w-full max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col items-center gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              aria-label="Email Address"
              className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 text-slate-300 rounded-full focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none transition-colors duration-300"
              required
            />
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full">
              <button 
                type="button"
                onClick={() => handleSubmit('pre-order')}
                className="w-full sm:w-auto px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-full text-lg hover:bg-cyan-400 hover:scale-105 transform transition-all duration-300"
              >
                Pre-Order for 160$
              </button>
              <button 
                type="button"
                onClick={() => handleSubmit('subscribe')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-slate-600 text-slate-300 font-bold rounded-full hover:bg-slate-800 hover:border-slate-500 transition-colors duration-300"
              >
                Get Updates
              </button>
            </div>
          </div>
        </form>
        
        <div className="mt-6 h-6">
            {error && <p className="text-red-400 text-md transition-opacity duration-300">{error}</p>}
            {message && <p className="text-green-400 text-md transition-opacity duration-300">{message}</p>}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;