
import React, { useState } from 'react';
import SearchIcon from './icons/SearchIcon';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative flex items-center shadow-lg">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., funny dad t shirt"
          className="w-full pl-6 pr-20 py-4 text-lg bg-slate-700 text-white placeholder-slate-400 border-2 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300"
          aria-label="Etsy niche search"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center bg-teal-500 text-white rounded-full hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-700 focus:ring-teal-400 transition-colors duration-300"
          aria-label="Search"
        >
          <SearchIcon />
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
