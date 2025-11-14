import { ImageWithFallback } from "@/components/ImageWithFallback";

const footerLinks = ["Features", "Security", "Docs", "Terms", "Privacy"];

export const Footer = () => {
  return (
    <footer className="border-t border-t-orange-500/20 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <ImageWithFallback src="/assets/brand/logo-happyhold.svg" alt="Happy Hold Logo" fallbackText="Logo" className="h-7 w-auto" />
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map(link => (
              <a key={link} href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
            ))}
          </div>
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Happy Hold.</p>
        </div>
      </div>
    </footer>
  );
};