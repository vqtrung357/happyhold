import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface LogoData {
  name: string;
  symbol: string;
  slug: string;
}

const chains: LogoData[] = [
  { name: "Ethereum", symbol: "ETH", slug: "ethereum-eth" },
  { name: "Solana", symbol: "SOL", slug: "solana-sol" },
  { name: "BNB Chain", symbol: "BNB", slug: "binance-coin-bnb" },
  { name: "Polygon", symbol: "MATIC", slug: "polygon-matic" },
  { name: "Avalanche", symbol: "AVAX", slug: "avalanche-avax" },
  { name: "Arbitrum", symbol: "ARB", slug: "arbitrum-arb" },
  { name: "Optimism", symbol: "OP", slug: "optimism-ethereum-op" },
  { name: "Tron", symbol: "TRX", slug: "tron-trx" },
  { name: "Base", symbol: "BASE", slug: "base-base" },
  { name: "Toncoin", symbol: "TON", slug: "toncoin-ton" },
];

const coins: LogoData[] = [
  { name: "Bitcoin", symbol: "BTC", slug: "bitcoin-btc" },
  { name: "Ethereum", symbol: "ETH", slug: "ethereum-eth" },
  { name: "Tether", symbol: "USDT", slug: "tether-usdt" },
  { name: "USD Coin", symbol: "USDC", slug: "usd-coin-usdc" },
  { name: "BNB", symbol: "BNB", slug: "binance-coin-bnb" },
  { name: "XRP", symbol: "XRP", slug: "ripple-xrp" },
  { name: "Solana", symbol: "SOL", slug: "solana-sol" },
  { name: "Cardano", symbol: "ADA", slug: "cardano-ada" },
  { name: "Dogecoin", symbol: "DOGE", slug: "dogecoin-doge" },
  { name: "Toncoin", symbol: "TON", slug: "toncoin-ton" },
];

const LogoChip: React.FC<LogoData> = ({ name, symbol, slug }) => {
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
          const response = await fetch(url);
          if (response.ok) {
            if (isMounted) setLogoUrl(url);
            return;
          }
        } catch (e) { /* continue */ }
      }
      if (isMounted) setError(true);
    };

    fetchLogo();
    return () => { isMounted = false; };
  }, [name, symbol, slug]);

  const chipClasses = "flex-shrink-0 h-16 w-16 md:h-20 md:w-20 flex items-center justify-center rounded-full transition-all duration-300";
  const hoverClasses = "hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20 hover:brightness-110";

  if (error) {
    return (
      <div aria-label={`${name} logo`} className={cn(chipClasses, hoverClasses, "bg-gradient-to-br from-orange-500/20 to-black text-white font-bold text-lg")}>
        {symbol.toUpperCase()}
      </div>
    );
  }

  return (
    <div aria-label={`${name} logo`} className={cn(chipClasses, hoverClasses, "bg-white/5 backdrop-blur-md border border-white/10 p-3 md:p-4")}>
      {logoUrl ? <img src={logoUrl} alt={`${name} logo`} className="max-h-full max-w-full" /> : <div className="h-8 w-8 bg-gray-700 rounded-full animate-pulse" />}
    </div>
  );
};

interface MarqueeRowProps {
  items: LogoData[];
  direction?: 'left' | 'right';
  duration?: string;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({ items, direction = 'left', duration = '40s' }) => {
  const animationClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';
  return (
    <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
      <div
        className={cn("flex min-w-full shrink-0 items-center justify-around gap-6 md:gap-8 group-hover:[animation-play-state:paused]", animationClass)}
        style={{ '--duration': duration, '--gap': '1.5rem' } as React.CSSProperties}
      >
        {[...items, ...items].map((item, index) => (
          <LogoChip key={`${item.symbol}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
};

export const EcosystemLogos = () => {
  return (
    <section id="ecosystem-logos" className="py-20 sm:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Trusted Across Leading Chains & Top Assets
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Seamless support for major ecosystems and market-leading tokens.
          </p>
        </div>
        <div className="mt-16 space-y-8">
          <MarqueeRow items={chains} direction="left" duration="30s" />
          <MarqueeRow items={coins} direction="right" duration="25s" />
        </div>
      </div>
    </section>
  );
};