
import React from 'react';
import { Check, Brain, Globe } from 'lucide-react';

const milestones = [
  {
    title: "P2P Messaging",
    status: "complete",
    icon: <Check className="h-6 w-6" />,
    description: "Secure peer-to-peer communication with no server required"
  },
  {
    title: "Multi-runtime Support",
    status: "wip",
    icon: <Brain className="h-6 w-6" />, // Replacing Flask with Brain as it's available
    description: "Run Windows, Android, and Linux apps directly in your browser"
  },
  {
    title: "Privacy Tunnels",
    status: "next",
    icon: <Check className="h-6 w-6" />, // Using Check instead of Lock
    description: "Enhanced security with multi-layer encryption"
  },
  {
    title: "Emotional AI Assistant",
    status: "design",
    icon: <Brain className="h-6 w-6" />,
    description: "Context-aware AI that understands you on a deeper level"
  },
  {
    title: "Web3/Mesh Network",
    status: "tbd",
    icon: <Globe className="h-6 w-6" />,
    description: "Decentralized infrastructure for true ownership"
  }
];

const statusColors = {
  complete: "bg-green-500",
  wip: "bg-yellow-500",
  next: "bg-blue-500",
  design: "bg-purple-500",
  tbd: "bg-gray-500"
};

const statusText = {
  complete: "✅ Complete",
  wip: "🧪 Work In Progress",
  next: "🔐 Coming Next",
  design: "🧠 In Design",
  tbd: "🌐 To Be Determined"
};

const RoadmapSection: React.FC = () => {
  return (
    <section className="py-20 px-4 relative" id="roadmap">
      <div className="absolute inset-0 bg-cosmic-gradient opacity-20 -z-10"></div>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6">
          <span className="text-space-purple">Roadmap</span> Showcase
        </h2>
        <p className="text-xl text-center mb-16 text-space-light-purple max-w-2xl mx-auto">
          Our cosmic journey through the development of SPACE Web
        </p>
        
        <div className="relative">
          {/* Galaxy Trail */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-space-purple via-space-blue to-transparent -ml-0.5 hidden md:block"></div>
          
          <div className="space-y-16 md:space-y-0 relative">
            {milestones.map((milestone, i) => (
              <div 
                key={i} 
                className={`flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} md:gap-8`}
              >
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:text-right' : ''} mb-6 md:mb-0`}>
                  <div 
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                      statusColors[milestone.status as keyof typeof statusColors]
                    }`}
                  >
                    {statusText[milestone.status as keyof typeof statusText]}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-space-purple">{milestone.title}</h3>
                  <p className="text-space-light-purple">{milestone.description}</p>
                </div>
                
                <div className="md:w-16 md:flex md:justify-center hidden md:block">
                  <div className={`w-12 h-12 rounded-full ${statusColors[milestone.status as keyof typeof statusColors]} flex items-center justify-center z-10`}>
                    {milestone.icon}
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
