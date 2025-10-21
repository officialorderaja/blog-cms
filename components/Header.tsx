'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header: React.FC = () => {
  const pathname = usePathname();
  
  const getLinkClass = (path: string) => {
    return pathname === path 
      ? 'text-blue-500 font-semibold' 
      : 'text-gray-600 hover:text-blue-500 transition-colors';
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gray-800 flex items-center">
              <span className="text-3xl mr-2">🚀</span>
              <span>QuantumLeap</span>
            </Link>
          </div>
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className={getLinkClass('/')}>
                Blog
              </Link>
              <Link href="/admin" className={getLinkClass('/admin')}>
                CMS Panel
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
