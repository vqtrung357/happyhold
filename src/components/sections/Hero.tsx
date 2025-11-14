import { useState } from "react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onConnectClick: () => void;
  onDownloadClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onConnectClick, onDownloadClick }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = "/assets/wallet-dashboard.png";

  return (
    <section className="relative flex items-center justify-center min-h-[min(640px,90vh)] py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-[-2] bg-gradient-to-br from-orange-900/5 via-black to-black"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 items-center">
          {/* Left Column */}
          <div className="text-center md:text-left max-w-xl mx-auto md:mx-0">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#FF8A00] via-[#FF4D4D] to-[#FFB300]">
              Hold Smarter. Earn Happier.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-300">
              Manage, earn, and grow your crypto portfolio with institutional-grade security and real yield strategies.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button onClick={onDownloadClick} size="lg" className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold hover:brightness-110 transition-all">
                Download
              </Button>
              <Button onClick={onConnectClick} size="lg" variant="outline" className="bg-transparent border-gray-600 text-gray-300 hover:bg-white/10 hover:text-white">
                Connect (Demo)
              </Button>
            </div>
          </div>
          
          {/* Right Column - Visual Container */}
          <div className="relative flex justify-center items-center">
            <div className="group relative w-[min(360px,90vw)] 
                           md:w-[540px] md:scale-110 
                           lg:w-[580px] 
                           xl:w-auto xl:scale-140 xl:-translate-x-20 
                           transition-transform duration-300">
              
              {/* Glow Effect */}
              <div className="absolute -inset-12 z-[-1] bg-gradient-to-br from-[#FF8A00] via-[#FF4D4D] to-[#FFB300] opacity-20 blur-3xl transition-opacity duration-300 md:group-hover:opacity-25"></div>
              
              {/* Image Frame */}
              <div className="relative xl:w-[600px] aspect-[16/10] rounded-2xl shadow-2xl shadow-black/50 transition-transform duration-300 md:group-hover:scale-[1.01] md:group-hover:-translate-y-1">
                {imageError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-orange-600/50 to-black text-center rounded-2xl p-4">
                    <h3 className="font-medium text-white">Mockup not provided</h3>
                    <p className="text-sm text-gray-400 mt-1">Place /public/assets/wallet-dashboard.png</p>
                  </div>
                ) : (
                  <img
                    src={imageUrl}
                    alt="Happy Hold wallet dashboard mockup"
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-contain object-left-center rounded-2xl pr-6"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};