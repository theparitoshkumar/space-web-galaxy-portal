
import React, { useEffect, useState } from 'react';

const StarField: React.FC = () => {
  const [stars, setStars] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const createStars = () => {
      const starCount = Math.min(window.innerWidth / 3, 150);
      const newStars = [];
      
      for (let i = 0; i < starCount; i++) {
        const size = Math.random() * 2 + 1;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        
        newStars.push(
          <div 
            key={i}
            className="star absolute" 
            style={{ 
              '--size': size, 
              '--left': left, 
              '--top': top, 
              '--delay': delay 
            } as React.CSSProperties}
          />
        );
      }
      
      setStars(newStars);
    };
    
    createStars();
    
    window.addEventListener('resize', createStars);
    return () => {
      window.removeEventListener('resize', createStars);
    };
  }, []);

  return <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">{stars}</div>;
};

export default StarField;
