
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin, Send, Star, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative py-20 px-4 border-t border-space-purple/20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-space-purple opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-space-blue opacity-10 rounded-full blur-3xl"></div>
        
        {/* Tiny stars */}
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full bg-white"
            style={{ 
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.3,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite ${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Investor & Sponsor Section */}
        <div className="mb-16 p-8 rounded-2xl bg-gradient-to-br from-space-deeper-purple/80 to-space-deeper-purple/40 backdrop-blur-md border border-space-purple/30 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">Partner with SPACE Web</h3>
              <p className="text-space-light-purple mb-6">
                Join us on our mission to revolutionize the web. We're seeking visionary investors and partners who want to shape the future of digital experience.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button variant="default" className="bg-space-purple hover:bg-space-dark-purple">
                  Investor Deck
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="border-space-light-purple text-space-light-purple hover:bg-space-purple/20">
                  Partnership Opportunities
                </Button>
              </div>
            </div>
            <div className="bg-space-deeper-purple p-6 rounded-xl border border-space-purple/20 shadow-inner">
              <h4 className="font-semibold mb-3 text-space-light-purple">Trusted By</h4>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-12 bg-white/5 rounded-md flex items-center justify-center border border-white/10">
                    <div className="text-white/50 text-xs">Partner {i}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-space-purple rounded-full flex items-center justify-center shadow-lg shadow-space-purple/30">
                <Star className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SPACE<span className="bg-clip-text text-transparent bg-gradient-to-r from-space-purple to-space-blue">Web</span></span>
            </div>
            <p className="text-space-light-purple mb-6">
              The world's first universal browser that puts your privacy and freedom first. Created on Earth by humans and AI working together.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-space-deeper-purple flex items-center justify-center border border-space-purple/30 hover:bg-space-purple/20 transition-colors shadow-md hover:shadow-space-purple/30"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 text-space-light-purple" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-space-deeper-purple flex items-center justify-center border border-space-purple/30 hover:bg-space-purple/20 transition-colors shadow-md hover:shadow-space-purple/30"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-space-light-purple" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-space-deeper-purple flex items-center justify-center border border-space-purple/30 hover:bg-space-purple/20 transition-colors shadow-md hover:shadow-space-purple/30"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-space-light-purple" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 grid sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-medium mb-4 text-white">Resources</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Docs</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">API Reference</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Tutorials</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Blog</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Investor Relations</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-4 text-white">Community</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Discord</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">GitHub</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Reddit</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Twitter</a></li>
                <li><a href="#" className="text-space-light-purple hover:text-space-purple transition-colors">Contributors</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-4 text-white">Let's stay in SPACE</h3>
              <p className="text-space-light-purple mb-4 text-sm">
                Subscribe for updates on releases, features, and investment opportunities
              </p>
              <div className="relative">
                <Input 
                  placeholder="Your email address" 
                  className="bg-space-deeper-purple border-space-purple/30 focus-visible:ring-space-purple pr-12 shadow-inner"
                />
                <Button size="sm" className="absolute right-1 top-1 bg-gradient-to-r from-space-purple to-space-blue hover:from-space-dark-purple hover:to-space-blue h-8 w-8 p-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-space-purple/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-space-light-purple">
          <div>
            &copy; {new Date().getFullYear()} SPACE Web. All rights reserved.
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-space-purple transition-colors">Terms</a>
            <a href="#" className="hover:text-space-purple transition-colors">Privacy</a>
            <a href="#" className="hover:text-space-purple transition-colors">Cookies</a>
            <a href="#" className="hover:text-space-purple transition-colors">Investors</a>
          </div>
        </div>
      </div>
      
      <style>
        {`
          @keyframes twinkle {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
