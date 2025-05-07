
import React from 'react';
import { Globe, Shield, Bot, Leaf, Code } from 'lucide-react';

const features = [
  {
    icon: <Globe className="h-10 w-10" />,
    emoji: "🪐",
    title: "Cross-Platform Magic",
    description: "Run Windows, Android, Linux apps—right in your browser. No emulators, no installs.",
  },
  {
    icon: <Shield className="h-10 w-10" />,
    emoji: "🕊️",
    title: "Freedom & Privacy",
    description: "Fully serverless, peer-to-peer, and open-source. Own your experience.",
  },
  {
    icon: <Bot className="h-10 w-10" />,
    emoji: "🤖",
    title: "AI at Your Side",
    description: "Real-time summaries, voice navigation, and emotion-aware browsing support.",
  },
  {
    icon: <Leaf className="h-10 w-10" />,
    emoji: "🌿",
    title: "Mindful by Design",
    description: "Focus-first modes, no dark UX tricks, and encouragement for healthy usage.",
  },
  {
    icon: <Code className="h-10 w-10" />,
    emoji: "🛠️",
    title: "Dev Playground",
    description: "Built-in sandbox, live code previews, and debugging tools you'll love.",
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 px-4" id="features">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          <span className="text-space-purple">Why</span> SPACE Web?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-space-deeper-purple bg-opacity-60 rounded-xl p-6 hover:shadow-lg hover:shadow-space-purple/20 transition-all border border-space-purple/20"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-space-purple bg-opacity-20 mx-auto mb-4">
                <div className="text-3xl">{feature.emoji}</div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-center text-space-purple">{feature.title}</h3>
              <p className="text-gray-300 text-center">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
