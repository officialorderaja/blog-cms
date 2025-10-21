import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} QuantumLeap Blog. All rights reserved.</p>
        <p className="text-sm mt-1">Built for peak SEO performance with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
