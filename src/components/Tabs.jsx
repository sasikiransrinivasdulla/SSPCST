import React, { useState } from 'react';

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full">
      <div className="flex space-x-1 border-b border-border bg-card p-1 rounded-t-xl">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`
              flex-1 py-2.5 px-4 text-sm font-medium rounded-lg transition-all duration-300
              ${activeTab === index 
                ? 'bg-background text-white shadow-sm ring-1 ring-border' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="bg-background border border-t-0 border-border rounded-b-xl overflow-hidden transition-opacity duration-300">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
