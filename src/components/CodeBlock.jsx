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
    <div className="w-full rounded-b-xl flex flex-col bg-[#0f0f0f]">
      {/* Code Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/50 bg-[#141414]">
        <span className="text-xs text-gray-400 font-mono">{filename}</span>
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
          title="Copy code"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto text-sm font-mono leading-relaxed max-h-[600px] bg-[#0f0f0f]">
        {code ? (
          <SyntaxHighlighter
            language={language}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: '1rem',
              background: 'transparent',
              fontSize: '0.875rem',
            }}
          >
            {code}
          </SyntaxHighlighter>
        ) : (
          <div className="p-4 text-gray-300">{'// Code will appear here'}</div>
        )}
      </div>
    </div>
  );
};

export default CodeBlock;
