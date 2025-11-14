import { Button } from "@/components/ui/button";

interface CtaProps {
  onDownloadClick: () => void;
}

export const Cta: React.FC<CtaProps> = ({ onDownloadClick }) => {
  return (
    <section id="download" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-400">
          Start holding with confidence.
        </h2>
        <p className="mt-4 text-lg text-gray-400">Scan to install Happy Hold.</p>
        <div className="mt-8">
          <Button onClick={onDownloadClick} size="lg" className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold hover:brightness-110 transition-all px-10 py-6 text-lg">
            Download App
          </Button>
        </div>
      </div>
    </section>
  );
};