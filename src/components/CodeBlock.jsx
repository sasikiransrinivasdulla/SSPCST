import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeBlock = ({ code, language = 'bash', filename = 'script.sh' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code || '');
    setCopied(true);
    // UI logic only: reset state after 2 seconds
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-[16px] border border-[#1f1f1f] bg-[#0d0d0d] overflow-hidden flex flex-col relative group">
      {/* Code Header - minimal absolute button over code or very minimal top bar */}
      <div className="absolute top-4 right-4 z-10 flex items-center justify-end">
        <button 
          onClick={handleCopy}
          className="p-2 rounded-lg bg-[#1a1a1a] text-[#7a7a7a] hover:text-white hover:bg-[#2a2a2a] transition-all duration-[250ms] focus:outline-none opacity-0 group-hover:opacity-100 shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          title="Copy code"
        >
          {copied ? <Check className="w-[14px] h-[14px] text-green-400" /> : <Copy className="w-[14px] h-[14px]" />}
        </button>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto text-[13px] font-mono leading-[1.6] max-h-[600px] scrollbar-thin scrollbar-thumb-[#2a2a2a] scrollbar-track-transparent">
        {code ? (
          <SyntaxHighlighter
            language={language}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: '20px',
              background: '#0d0d0d',
              fontSize: '13px',
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            }}
          >
            {code}
          </SyntaxHighlighter>
        ) : (
          <div className="p-5 text-[#5a5a5a]">{'// Code will appear here'}</div>
        )}
      </div>
    </div>
  );
};

export default CodeBlock;
