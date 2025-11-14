import React, { useState } from 'react';

interface OrderTypeCardProps {
  title: string;
  description: string;
  imageSrc: string;
}

const orderTypesData: OrderTypeCardProps[] = [
  {
    title: "Swap",
    description: "Instantly exchange one token for another on the same blockchain by connecting to DEX providers.",
    imageSrc: "/assets/trade/swap.png",
  },
  {
    title: "Cross-Chain",
    description: "Bridge your assets between different blockchains seamlessly by integrating bridge protocols.",
    imageSrc: "/assets/trade/crosschain.png",
  },
  {
    title: "Advanced Trade",
    description: "Advanced trading options allow you to have precise control of your orders.",
    imageSrc: "/assets/trade/advanced.png",
  },
  {
    title: "Quick Trade",
    description: "Execute trades quickly with minimal steps and clear charts.",
    imageSrc: "/assets/trade/quick.png",
  },
];

const OrderTypeCard: React.FC<OrderTypeCardProps> = ({ title, description, imageSrc }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group rounded-3xl p-px bg-gradient-to-b from-white/10 to-transparent transition-all duration-300 hover:bg-white/20 focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 focus-within:ring-offset-black">
      <div className="bg-[#0F0F11]/80 backdrop-blur-xl rounded-[23px] p-4 h-full transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-xl shadow-lg">
          {imgError ? (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-600/30 to-black text-white font-bold text-xl">
              {title}
            </div>
          ) : (
            <img
              src={imageSrc}
              alt={`${title} screen`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className="mt-4">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="mt-1 text-gray-400 text-sm line-clamp-2">{description}</p>
        </div>
      </div>
    </div>
  );
};

export const OrderTypes = () => {
  return (
    <section id="order-types" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C] to-[#110c18] z-[-1]"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent blur-md"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Simple and Advanced Order Types
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            From instant swaps to precision trading — everything you need in one app.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {orderTypesData.map((card) => (
            <OrderTypeCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};