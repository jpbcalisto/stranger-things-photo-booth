import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 text-center">
      <h1 className="font-bungee text-4xl md:text-6xl text-red-600 tracking-wider" style={{ textShadow: '0 0 5px #f00, 0 0 10px #f00, 0 0 15px #f00' }}>
        Stranger AI
      </h1>
      <p className="text-zinc-300 mt-2 text-lg">Your 80s Photo Booth</p>
    </header>
  );
};

export default Header;
