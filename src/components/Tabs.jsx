import React, { useState } from 'react';

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full">
      <div className="flex space-x-6 border-b border-[#1a1a1a] px-2">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`
              relative py-3 px-1 text-[13px] font-medium tracking-[0.02em] transition-all duration-[250ms] outline-none
              ${activeTab === index 
                ? 'text-white' 
                : 'text-[#666666] hover:text-[#999999]'}
            `}
          >
            {tab.label}
            {activeTab === index && (
              <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)]"></span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-6 animate-in fade-in duration-[300ms]">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
