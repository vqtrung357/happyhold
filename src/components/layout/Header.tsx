import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onConnectClick: () => void;
  onDownloadClick: () => void;
}

const navItems = ["Features", "Security", "Download", "Docs"];

export const Header: React.FC<HeaderProps> = ({ onConnectClick, onDownloadClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const logoUrl = "/assets/logo.svg";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: string) => {
    if (item === 'Download') {
      onDownloadClick();
    }
    // In a real app, you'd scroll to sections
    console.log(`Navigate to ${item}`);
    setIsMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/30 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="/" className="block opacity-85 hover:opacity-100 transition-opacity duration-200">
              {logoError ? (
                <div className="h-7 md:h-[30px] lg:h-9 flex items-center font-bold text-[#EDEFF5]">
                  Happy Hold
                </div>
              ) : (
                <img
                  src={logoUrl}
                  alt="Happy Hold logo"
                  className="h-7 md:h-[30px] lg:h-9 w-auto"
                  onError={() => setLogoError(true)}
                />
              )}
            </a>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => handleNavClick(item)} className="text-gray-300 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button onClick={onConnectClick} className="bg-transparent border border-orange-500 text-white hover:bg-orange-500/20">
              Connect (Demo)
            </Button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-lg pb-4">
          <nav className="flex flex-col items-center space-y-4">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => handleNavClick(item)} className="text-gray-300 hover:text-white transition-colors">
                {item}
              </a>
            ))}
            <Button onClick={onConnectClick} className="bg-transparent border border-orange-500 text-white hover:bg-orange-500/20 w-4/5">
              Connect (Demo)
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};