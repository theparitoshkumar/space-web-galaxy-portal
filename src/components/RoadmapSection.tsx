
import React from 'react';
import { Check, Brain, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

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
    icon: <Brain className="h-6 w-6" />,
    description: "Run Windows, Android, and Linux apps directly in your browser"
  },
  {
    title: "Privacy Tunnels",
    status: "next",
    icon: <Check className="h-6 w-6" />,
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

const statusGlows = {
  complete: "shadow-green-500/50",
  wip: "shadow-yellow-500/50",
  next: "shadow-blue-500/50",
  design: "shadow-purple-500/50",
  tbd: "shadow-gray-500/50"
};

const statusText = {
  complete: "✅ Complete",
  wip: "🧪 Work In Progress",
  next: "🔐 Coming Next",
  design: "🧠 In Design",
  tbd: "🌐 To Be Determined"
};

const RoadmapSection: React.FC = () => {
  const isMobile = useIsMobile();
  const [expandedMilestone, setExpandedMilestone] = React.useState<number | null>(null);
  
  const toggleMilestone = (index: number) => {
    setExpandedMilestone(expandedMilestone === index ? null : index);
  };

  return (
    <section className="py-20 px-4 relative" id="roadmap">
      <div className="absolute inset-0 bg-cosmic-gradient opacity-20 -z-10"></div>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 animate-fade-in">
          <span className="text-space-purple">Roadmap</span> Showcase
        </h2>
        <p className="text-xl text-center mb-16 text-space-light-purple max-w-2xl mx-auto animate-fade-in" style={{animationDelay: "200ms"}}>
          Our cosmic journey through the development of SPACE Web
        </p>
        
        {/* Desktop Timeline */}
        <div className="relative hidden md:block">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-space-purple via-space-blue to-transparent -ml-0.5"></div>
          
          <div className="space-y-16 relative">
            {milestones.map((milestone, i) => (
              <div 
                key={i} 
                className={`flex flex-row items-center ${i % 2 === 0 ? 'flex-row-reverse' : ''} gap-8 transition-all duration-500 opacity-0 translate-y-4`}
                style={{ animationName: 'fadeInUp', animationDuration: '1s', animationDelay: `${i * 0.2}s`, animationFillMode: 'forwards' }}
              >
                <div className={`w-1/2 ${i % 2 === 0 ? 'text-right' : ''} mb-6 md:mb-0`}>
                  <div 
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                      statusColors[milestone.status as keyof typeof statusColors]
                    } transform transition-transform hover:scale-105 cursor-default`}
                  >
                    {statusText[milestone.status as keyof typeof statusText]}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-space-purple">{milestone.title}</h3>
                  <p className="text-space-light-purple">{milestone.description}</p>
                </div>
                
                <div className="w-16 flex justify-center">
                  <div 
                    className={cn(
                      `w-12 h-12 rounded-full flex items-center justify-center z-10 shadow-lg transition-all duration-300 hover:scale-110`,
                      statusColors[milestone.status as keyof typeof statusColors],
                      statusGlows[milestone.status as keyof typeof statusGlows]
                    )}
                  >
                    {milestone.icon}
                  </div>
                </div>
                
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile Timeline */}
        <div className="block md:hidden space-y-8">
          {milestones.map((milestone, i) => (
            <div 
              key={i}
              className="bg-space-deeper-purple bg-opacity-60 rounded-lg border border-space-purple/20 overflow-hidden transition-all duration-300 opacity-0 translate-y-4"
              style={{ animationName: 'fadeInUp', animationDuration: '1s', animationDelay: `${i * 0.2}s`, animationFillMode: 'forwards' }}
            >
              <div 
                className="flex items-center justify-between p-4 cursor-pointer"
                onClick={() => toggleMilestone(i)}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className={cn(
                      `w-10 h-10 rounded-full flex items-center justify-center shadow-lg`,
                      statusColors[milestone.status as keyof typeof statusColors],
                      statusGlows[milestone.status as keyof typeof statusGlows]
                    )}
                  >
                    {milestone.icon}
                  </div>
                  <h3 className="font-bold text-space-purple">{milestone.title}</h3>
                </div>
                <div>
                  {expandedMilestone === i ? 
                    <ChevronUp className="h-5 w-5 text-space-light-purple" /> : 
                    <ChevronDown className="h-5 w-5 text-space-light-purple" />}
                </div>
              </div>
              
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  expandedMilestone === i ? "max-h-40" : "max-h-0"
                )}
              >
                <div className="p-4 pt-0">
                  <div 
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                      statusColors[milestone.status as keyof typeof statusColors]
                    }`}
                  >
                    {statusText[milestone.status as keyof typeof statusText]}
                  </div>
                  <p className="text-space-light-purple">{milestone.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add keyframe animations */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default RoadmapSection;
