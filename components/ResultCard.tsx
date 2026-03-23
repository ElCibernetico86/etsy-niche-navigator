import React, { useState, useEffect } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon';

interface ResultCardProps {
  url: string;
  query: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ url, query }) => {
  const [copied, setCopied] = useState(false);

  // Reset copied state if the generated URL changes (new search)
  useEffect(() => {
    setCopied(false);
  }, [url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <div className="animate-fade-in-up bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl text-left mt-6 w-full max-w-2xl mx-auto">
      <div className="mb-4">
        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Generated Link for</h3>
        <p className="text-xl font-semibold text-white truncate">"{query}"</p>
      </div>

      <div className="relative mb-6">
        <div className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-400 text-sm font-mono truncate select-all">
          {url}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={handleCopy}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
            copied 
              ? 'bg-green-500 text-white hover:bg-green-600' 
              : 'bg-slate-700 text-white hover:bg-slate-600 hover:scale-[1.02]'
          }`}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold bg-teal-500 text-white hover:bg-teal-600 hover:scale-[1.02] transition-all duration-200"
        >
          <ExternalLinkIcon />
          <span>Open Website</span>
        </a>
      </div>
    </div>
  );
};

export default ResultCard;