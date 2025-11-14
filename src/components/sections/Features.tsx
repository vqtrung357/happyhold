import { Globe, Coins, ShieldCheck, Fuel, LucideProps } from 'lucide-react';
import React from 'react';

interface Feature {
  title: string;
  description: string;
  icon: React.FC<LucideProps>;
  badge: string;
}

const featuresData: Feature[] = [
  {
    title: "Multi-Chain Portfolio",
    description: "Track and manage assets across major chains from one dashboard.",
    icon: Globe,
    badge: "Chains: 10+",
  },
  {
    title: "Real Yield Strategies",
    description: "See APY, staking, and lending rewards with live analytics.",
    icon: Coins,
    badge: "APY up to 18%",
  },
  {
    title: "Advanced Security",
    description: "MPC + hardware-grade protection and transaction policies.",
    icon: ShieldCheck,
    badge: "MPC + Policies",
  },
  {
    title: "Gas & Fees Optimizer",
    description: "Smart routing to minimize spend across networks.",
    icon: Fuel,
    badge: "Save up to 30%",
  },
];

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => {
  const Icon = feature.icon;
  return (
    <div className="group relative rounded-3xl p-px bg-gradient-to-b from-white/10 to-transparent transition-all duration-500 hover:bg-white/20 shadow-lg shadow-black/20 focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 focus-within:ring-offset-black">
      <div className="bg-[#0F0F11]/80 backdrop-blur-xl rounded-[23px] p-6 h-full flex flex-col transition-all duration-500 group-hover:scale-[1.015] group-hover:-translate-y-1">
        <div className="relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl mb-4 overflow-hidden transition-all duration-300 group-hover:scale-105">
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_var(--tw-gradient-stops)) from-orange-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Icon className="w-6 h-6 text-orange-400 z-10" />
        </div>

        <h3 className="text-xl font-bold text-white tracking-tight">{feature.title}</h3>
        <p className="mt-2 text-gray-400 text-sm line-clamp-2 flex-grow">{feature.description}</p>

        <div className="mt-4">
          <div className="inline-block text-xs text-white/80 bg-white/10 px-3 py-1 rounded-full border border-white/10">
            {feature.badge}
          </div>
        </div>
        
        <div className="absolute inset-0 overflow-hidden rounded-[23px] pointer-events-none">
            <span style={{ top: '20%', left: '30%', animationDelay: '0s' }} className="absolute h-1 w-1 bg-orange-300/50 rounded-full opacity-0 group-hover:animate-sparkle"></span>
            <span style={{ top: '50%', left: '60%', animationDelay: '0.8s' }} className="absolute h-0.5 w-0.5 bg-orange-300/50 rounded-full opacity-0 group-hover:animate-sparkle"></span>
            <span style={{ top: '80%', left: '10%', animationDelay: '1.2s' }} className="absolute h-1 w-1 bg-orange-300/50 rounded-full opacity-0 group-hover:animate-sparkle"></span>
            <span style={{ top: '10%', left: '80%', animationDelay: '1.8s' }} className="absolute h-0.5 w-0.5 bg-orange-300/50 rounded-full opacity-0 group-hover:animate-sparkle"></span>
        </div>
      </div>
    </div>
  );
};

export const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};