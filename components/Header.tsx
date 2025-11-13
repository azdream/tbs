
import React from 'react';
import { VideoIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-base-200/50 backdrop-blur-sm sticky top-0 z-10 border-b border-base-300">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-3">
        <VideoIcon className="w-8 h-8 text-brand-primary" />
        <h1 className="text-xl md:text-2xl font-bold text-gray-100 tracking-tight">
          Gemini Video Analyzer
        </h1>
      </div>
    </header>
  );
};

export default Header;
