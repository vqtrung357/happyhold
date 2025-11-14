import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface MemeCoinLogoProps {
  slug: string;
  symbol: string;
  name: string;
  emoji?: string;
  className?: string;
}

export const MemeCoinLogo: React.FC<MemeCoinLogoProps> = ({ slug, symbol, name, emoji, className }) => {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchLogo = async () => {
      const urls = [
        `https://cryptologos.cc/logos/${slug}-logo.svg`,
        `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/${symbol.toLowerCase()}.png`
      ];

      for (const url of urls) {
        try {
          const response = await fetch(url, { method: 'HEAD' });
          if (response.ok) {
            if (isMounted) {
              setLogoUrl(url);
            }
            return;
          }
        } catch (e) {
          // Continue to the next URL
        }
      }
      if (isMounted) {
        setError(true);
      }
    };

    fetchLogo();
    return () => { isMounted = false; };
  }, [slug, symbol]);

  const containerClasses = cn(
    "h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white/5 backdrop-blur-md p-1",
    className
  );

  if (error || !logoUrl) {
    return (
      <div className={containerClasses}>
        <div className="h-full w-full rounded-full flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-black text-white font-bold text-xs">
          {symbol.slice(0, 4)}
          {emoji && <span className="ml-0.5 text-sm">{emoji}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <img src={logoUrl} alt={`${name} logo`} className="max-h-full max-w-full rounded-full" />
    </div>
  );
};