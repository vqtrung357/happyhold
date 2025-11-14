import { Wallet, Ticket, ChevronRight, TrendingUp, BarChart2, Layers } from 'lucide-react';
import { MemeCoinLogo } from '@/components/MemeCoinLogo';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const memecoins = [
  {
    name: "BETO",
    symbol: "BETO",
    slug: "beto",
    emoji: "🐭",
    source: "pump.fun",
    timeAgo: "6m ago",
    price: "$0.0463",
    change: 1059.01,
    progress: 95.52,
    volume: "$14.88K",
    marketCap: "$63.47K",
  },
  {
    name: "JJPP",
    symbol: "JJPP",
    slug: "jjpp",
    emoji: "🎃",
    source: "pump.fun",
    timeAgo: "6m ago",
    price: "$0.0441",
    change: 10.01,
    progress: 86.32,
    volume: "$33.39K",
    marketCap: "$41.72K",
  },
  {
    name: "Bonk",
    symbol: "BONK",
    slug: "bonk",
    emoji: "🦴",
    source: "Solana",
    timeAgo: "12m ago",
    price: "$0.000014",
    change: 4.21,
    progress: 72.10,
    volume: "$2.31M",
    marketCap: "$920.4M",
  },
  {
    name: "dogwifhat",
    symbol: "WIF",
    slug: "dogwifhat-wif",
    emoji: "🎩",
    source: "Solana",
    timeAgo: "9m ago",
    price: "$2.39",
    change: -1.80,
    progress: 63.00,
    volume: "$76.2M",
    marketCap: "$2.39B",
  },
];

export const SmartMoneyMemeScan = () => {
  return (
    <section id="smart-money-memescan" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-[#EDEFF5]">
            Smart Money & MemeScan
          </h2>
          <p className="mt-4 text-lg text-[#AAB3BF]">
            See what's moving before the crowd does.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative rounded-3xl p-px bg-gradient-to-b from-white/10 to-transparent transition-all duration-300 hover:bg-purple-500/20">
            <div className="bg-[#0F0F11]/80 backdrop-blur-xl rounded-[23px] p-6 h-full transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <Wallet className="h-6 w-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Smart Money</h3>
                </div>
                <p className="mt-2 text-gray-400">Be in the know of what other wallets are doing. Trace the latest actions, updated by the seconds.</p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" />
            </div>
          </div>
          <div className="group relative rounded-3xl p-px bg-gradient-to-b from-white/10 to-transparent transition-all duration-300 hover:bg-sky-500/20">
            <div className="bg-[#0F0F11]/80 backdrop-blur-xl rounded-[23px] p-6 h-full transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <Ticket className="h-6 w-6 text-sky-400" />
                  <h3 className="text-xl font-bold text-white">MemeScan</h3>
                </div>
                <p className="mt-2 text-gray-400">Discover the newest meme coins. Try your luck and see which one is going to moon.</p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {memecoins.map((coin) => (
            <div key={coin.name} className="group relative rounded-3xl p-px bg-gradient-to-b from-white/10 to-transparent transition-all duration-300 hover:bg-white/20 focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 focus-within:ring-offset-black">
              <div className="bg-[#0F0F11]/80 backdrop-blur-xl rounded-[23px] p-6 h-full transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <MemeCoinLogo slug={coin.slug} symbol={coin.symbol} name={coin.name} emoji={coin.emoji} />
                    <div>
                      <h4 className="text-lg font-bold text-white">{coin.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                        <span className="bg-white/10 px-2 py-0.5 rounded">{coin.source}</span>
                        <span>{coin.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{coin.price}</p>
                    <p className={cn("font-semibold", coin.change >= 0 ? 'text-[#2CE38F]' : 'text-[#FF6666]')}>
                      {coin.change >= 0 ? '+' : ''}{coin.change.toFixed(2)}%
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-gray-400">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /><span>Progress</span></p>
                    <p className="text-base font-semibold text-white">{coin.progress}%</p>
                    <Progress value={coin.progress} className="h-1 [&>div]:bg-gradient-to-r [&>div]:from-orange-500 [&>div]:to-amber-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5"><BarChart2 className="h-4 w-4" /><span>Volume</span></p>
                    <p className="text-base font-semibold text-white">{coin.volume}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5"><Layers className="h-4 w-4" /><span>Market Cap</span></p>
                    <p className="text-base font-semibold text-white">{coin.marketCap}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};