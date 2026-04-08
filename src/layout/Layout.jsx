import React from 'react';
import Header from '../components/Header';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col font-sans">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="w-full py-12 px-4 mt-10 border-t border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-3 text-center">
          <p className="text-[#a0a0a0] text-[11px] font-mono uppercase tracking-[0.15em]">
            Educational Purpose Only
          </p>
          <p className="text-[#7a7a7a] text-[10px] font-mono uppercase tracking-[0.1em]">
            Made with efforts for CSTians
          </p>
          <div className="text-[#5a5a5a] text-[10px] sm:text-[11px] max-w-2xl leading-relaxed mt-4">
            Any usage of this website for your Lab examination is not entertained and malpractice may be marked.<br className="hidden sm:block" />
            <span className="text-[#888888]">Only use it for preparation — thank you.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
