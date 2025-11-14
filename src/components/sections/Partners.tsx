import React, { useEffect, useState } from 'react';

interface LogoChipProps {
  name: string;
  symbol: string;
}

const LogoChip: React.FC<LogoChipProps> = ({ name, symbol }) => {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchLogo = async () => {
      const urls = [
        `https://cryptologos.cc/logos/${name.toLowerCase().replace(/\s+/g, '-')}-${symbol.toLowerCase()}-logo.svg`,
        `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/${symbol.toLowerCase()}.png`
      ];

      for (const url of urls) {
        try {
          const response = await fetch(url);
          if (response.ok) {
            setLogoUrl(url);
            return;
          }
        } catch (e) {
          // continue
        }
      }
      setError(true);
    };

    fetchLogo();
  }, [name, symbol]);

  if (error) {
    return (
      <div className="h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-500/20 to-black text-white font-bold text-sm transition-all hover:shadow-lg hover:shadow-orange-500/20">
        {symbol.toUpperCase()}
      </div>
    );
  }

  return (
    <div className="h-16 w-16 p-3 flex items-center justify-center bg-white/5 rounded-full backdrop-blur-md transition-all hover:brightness-125">
      {logoUrl ? <img src={logoUrl} alt={`${name} logo`} className="max-h-full max-w-full" /> : <div className="h-8 w-8 bg-gray-700 rounded-full animate-pulse" />}
    </div>
  );
};


const chains = [
    { name: "Ethereum", symbol: "ETH" }, { name: "Solana", symbol: "SOL" }, { name: "BNB", symbol: "BNB" },
    { name: "Polygon", symbol: "MATIC" }, { name: "Avalanche", symbol: "AVAX" }, { name: "Arbitrum", symbol: "ARB" },
    { name: "Optimism", symbol: "OP" }, { name: "Tron", symbol: "TRX" }, { name: "Base", symbol: "BASE" }, { name: "Toncoin", symbol: "TON" }
];

const coins = [
    { name: "Bitcoin", symbol: "BTC" }, { name: "Ethereum", symbol: "ETH" }, { name: "Tether", symbol: "USDT" },
    { name: "USD Coin", symbol: "USDC" }, { name: "BNB", symbol: "BNB" }, { name: "XRP", symbol: "XRP" },
    { name: "Solana", symbol: "SOL" }, { name: "Cardano", symbol: "ADA" }, { name: "Dogecoin", symbol: "DOGE" }, { name: "Toncoin", symbol: "TON" }
];

export const Partners = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {chains.map(c => <LogoChip key={c.symbol} name={c.name} symbol={c.symbol} />)}
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {coins.map(c => <LogoChip key={c.symbol + c.name} name={c.name} symbol={c.symbol} />)}
          </div>
        </div>
      </div>
    </section>
  );
};