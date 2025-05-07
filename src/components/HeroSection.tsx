
import React from 'react';
import { Button } from '@/components/ui/button';
import { Rocket, Heart, Github } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-nebula opacity-70"></div>
      
      <div className="floating-icons absolute inset-0 z-0">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full bg-space-purple bg-opacity-20 w-16 h-16 animate-float"
            style={{ 
              left: `${10 + (i * 20)}%`, 
              top: `${20 + (i * 10)}%`, 
              animationDelay: `${i * 0.5}s` 
            }}
          >
            <div className="absolute inset-2 bg-space-light-purple rounded-full bg-opacity-30 animate-pulse-glow"></div>
          </div>
        ))}
        <div className="absolute left-1/2 top-1/2 w-32 h-32 -ml-16 -mt-16 rounded-full bg-space-purple animate-pulse-glow">
          <div className="absolute inset-4 flex items-center justify-center text-white font-bold">
            SPACE Web
          </div>
          <div className="absolute inset-0 border-4 border-space-light-purple rounded-full animate-spin-slow opacity-70"></div>
        </div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white leading-tight">
          <span className="block">Open. Limitless. Yours.</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-space-light-purple max-w-3xl mx-auto">
          SPACE Web is the world's first universal browser that runs apps across platforms, 
          protects your privacy, works offline, and speaks your language—with AI by your side.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button variant="default" className="bg-space-purple hover:bg-space-dark-purple text-white group">
            <Rocket className="mr-2 h-5 w-5 group-hover:animate-float" />
            Get Started
          </Button>
          
          <Button variant="outline" className="border-space-light-purple text-space-light-purple hover:bg-space-dark-purple hover:text-white group">
            <Heart className="mr-2 h-5 w-5 group-hover:text-red-400" />
            Join the Mission
          </Button>
          
          <Button variant="outline" className="border-space-light-purple text-space-light-purple hover:bg-space-dark-purple hover:text-white group">
            <Github className="mr-2 h-5 w-5" />
            View on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
