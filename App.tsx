import React, { useState } from 'react';
import SearchForm from './components/SearchForm';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [result, setResult] = useState<{ query: string; url: string } | null>(null);

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      return; 
    }
    const encodedQuery = encodeURIComponent(query.trim());
    // The correct Etsy URL parameter for best sellers is `is_best_seller=true`.
    const etsyUrl = `https://www.etsy.com/search?q=${encodedQuery}&is_best_seller=true`;
    
    setResult({
      query: query.trim(),
      url: etsyUrl
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-2xl text-center">
        <header className="mb-8 animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-400 tracking-tight">
            Etsy Niche Navigator
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Instantly find the best-selling products in any niche.
          </p>
        </header>
        
        <div className="animate-fade-in-up">
          <SearchForm onSearch={handleSearch} />
          
          {result && (
            <ResultCard 
              key={result.url} 
              query={result.query} 
              url={result.url} 
            />
          )}
        </div>

        <footer className="mt-16 text-slate-500 text-sm">
          <p>Enter a niche, and choose to copy the link or open it directly.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;