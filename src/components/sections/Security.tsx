import { CheckCircle } from 'lucide-react';

const securityPoints = [
  "MPC key shards",
  "Device & policy approvals",
  "Insurance & audits",
];

export const Security = () => {
  return (
    <section id="security" className="relative py-20 sm:py-28 bg-black/20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSJub25lIiBzdHJva2U9InJnYigyNTUsMTM4LDAsMC4wNSkiPjxwYXRoIGQ9Ik0wIC41SDMyTTYuNSAwVjMyTTI1LjUgMFYzMk0zMiAxNS41SDBNMyAyMy41SDBNMjkgMjMuNUgzMiIvPjwvc3ZnPg==')] opacity-50"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Institutional-Grade Security.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-400">
            Retail Simplicity.
          </span>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
          Your keys are encrypted and distributed using secure MPC technology. Every transaction is verified, every asset insured.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {securityPoints.map((point) => (
            <div key={point} className="flex items-center gap-2 text-gray-300">
              <CheckCircle className="h-5 w-5 text-orange-500" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};