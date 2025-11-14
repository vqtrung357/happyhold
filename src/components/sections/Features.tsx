import { ImageWithFallback } from "@/components/ImageWithFallback";

const featuresData = [
  {
    title: "Multi-Chain Portfolio",
    description: "Track and manage assets across major chains from one dashboard.",
    image: "/assets/features/multi-chain.png",
  },
  {
    title: "Real Yield Strategies",
    description: "See APY, staking, and lending rewards with live analytics.",
    image: "/assets/features/rewards.png",
  },
  {
    title: "Advanced Security",
    description: "MPC + hardware-grade protection and transaction policies.",
    image: "/assets/features/security.png",
  },
  {
    title: "Gas & Fees Optimizer",
    description: "Smart routing to minimize spend across networks.",
    image: "/assets/features/fees.png",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature) => (
            <div key={feature.title} className="group p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50">
              <ImageWithFallback
                src={feature.image}
                alt={feature.title}
                fallbackText="Icon"
                className="h-12 w-12 mb-4 rounded-md"
              />
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};