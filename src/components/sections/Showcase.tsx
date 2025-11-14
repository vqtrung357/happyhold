import { ImageWithFallback } from "@/components/ImageWithFallback";

export const Showcase = () => {
  return (
    <section className="py-20 sm:py-28 text-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ImageWithFallback
          src="/assets/screens/wallet-dashboard.png"
          alt="Happy Hold Dashboard"
          fallbackText="Dashboard image not provided"
          className="w-full max-w-4xl mx-auto h-auto rounded-2xl shadow-2xl shadow-orange-900/20"
        />
        <p className="mt-8 text-lg text-gray-400">
          Unified balances • Action history • One-tap stake
        </p>
      </div>
    </section>
  );
};