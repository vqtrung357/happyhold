import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import heroShowcase from "../../assets/hero-showcase.webp";

interface HeroProps {
  onConnectClick: () => void;
  onDownloadClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onConnectClick, onDownloadClick }) => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-[-1] bg-radial-gradient(ellipse_at_top,_var(--tw-gradient_stops)) from-orange-900/30 via-transparent to-transparent"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#FF8A00] via-[#FF4D4D] to-[#FFB300]">
              Hold Smarter. Earn Happier.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto md:mx-0">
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
          <div className="flex justify-center">
            <ImageWithFallback
              src={heroShowcase}
              alt="Happy Hold App Showcase"
              fallbackText="Image not provided"
              className="w-full max-w-md h-auto rounded-2xl shadow-2xl shadow-orange-500/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};