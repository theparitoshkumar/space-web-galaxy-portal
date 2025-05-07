
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-space-deeper-purple/90 backdrop-blur-md py-2 shadow-lg' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-2xl font-bold text-white">SPACE<span className="text-space-purple">Web</span></span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-space-light-purple hover:text-white transition-colors">Features</a>
          <a href="#preview" className="text-space-light-purple hover:text-white transition-colors">Preview</a>
          <a href="#contributors" className="text-space-light-purple hover:text-white transition-colors">Contributors</a>
          <a href="#roadmap" className="text-space-light-purple hover:text-white transition-colors">Roadmap</a>
          <a href="#download" className="text-space-light-purple hover:text-white transition-colors">Download</a>
          <Button variant="default" size="sm" className="bg-space-purple hover:bg-space-dark-purple ml-4">
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-space-deeper-purple/95 backdrop-blur-md">
          <div className="px-4 py-2 space-y-4">
            <a 
              href="#features" 
              className="block text-space-light-purple hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>
            <a 
              href="#preview" 
              className="block text-space-light-purple hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Preview
            </a>
            <a 
              href="#contributors" 
              className="block text-space-light-purple hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contributors
            </a>
            <a 
              href="#roadmap" 
              className="block text-space-light-purple hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Roadmap
            </a>
            <a 
              href="#download" 
              className="block text-space-light-purple hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Download
            </a>
            <Button 
              variant="default" 
              className="w-full bg-space-purple hover:bg-space-dark-purple"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
