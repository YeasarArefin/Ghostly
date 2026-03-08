'use client';

import { useState } from 'react';
import { FaCopy } from 'react-icons/fa6';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeBlock = ({ code, language, isAutoDetected = false }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative bg-gray-900 rounded-lg overflow-hidden my-2 max-w-full min-w-0 ${isAutoDetected ? 'auto-detected-code' : ''}`}>
      <div className="flex justify-between items-center px-3 sm:px-4 py-2 bg-gray-800 border-b border-gray-700">
        <span className="text-xs text-gray-300 font-mono">{language || 'code'}</span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1 text-xs text-gray-300 hover:text-white transition-colors"
        >
          <FaCopy />
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <SyntaxHighlighter
        language={language || 'text'}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '12px 16px',
          background: '#1e1e1e',
          fontSize: '13px',
          lineHeight: '1.4',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          overflowX: 'auto',
          maxWidth: '100%',
        }}
        showLineNumbers={true}
        wrapLines={true}
        wrapLongLines={true}
        PreTag="div"
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;