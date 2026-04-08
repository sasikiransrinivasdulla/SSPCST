import React from 'react';
import Header from '../components/Header';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col font-sans">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
