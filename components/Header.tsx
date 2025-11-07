import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-20">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-white">
          <span className="text-indigo-400">VidBoost</span> Pro 🎬
        </h1>
        <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm md:text-base">
          Go Premium
        </button>
      </div>
    </header>
  );
};

export default Header;
