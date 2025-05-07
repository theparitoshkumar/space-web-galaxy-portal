
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 border-t border-space-purple/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-lg mb-2">
            Made in the open, from Earth 🌍 to the stars ✨
          </p>
          <p className="text-space-light-purple">
            Join our community and help shape the future of web browsing
          </p>
        </div>
        
        <div className="flex justify-center gap-6 mb-12">
          <a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">
            Discord
          </a>
          <a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">
            GitHub
          </a>
          <a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">
            Reddit
          </a>
        </div>
        
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-medium mb-4 text-center">Let's stay in SPACE together</h3>
          <div className="flex gap-2">
            <Input 
              placeholder="Your email address" 
              className="bg-space-deeper-purple border-space-purple/30 focus-visible:ring-space-purple"
            />
            <Button className="bg-space-purple hover:bg-space-dark-purple whitespace-nowrap">
              Subscribe
            </Button>
          </div>
        </div>
        
        <div className="mt-16 text-center text-sm text-space-light-purple">
          &copy; {new Date().getFullYear()} SPACE Web. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
