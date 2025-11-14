import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { OrderTypes } from "@/components/sections/OrderTypes";
import { SmartMoneyMemeScan } from "@/components/sections/SmartMoneyMemeScan";
import { Security } from "@/components/sections/Security";
import { EcosystemLogos } from "@/components/sections/EcosystemLogos";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/layout/Footer";
import { QrModal } from "@/components/modals/QrModal";
import { ConnectModal } from "@/components/modals/ConnectModal";

const Index = () => {
  const [isQrModalOpen, setQrModalOpen] = useState(false);
  const [isConnectModalOpen, setConnectModalOpen] = useState(false);

  return (
    <div className="bg-[#0A0A0C] text-white selection:bg-orange-500/30">
      <Header 
        onConnectClick={() => setConnectModalOpen(true)} 
        onDownloadClick={() => setQrModalOpen(true)} 
      />
      <main>
        <Hero 
          onConnectClick={() => setConnectModalOpen(true)} 
          onDownloadClick={() => setQrModalOpen(true)} 
        />
        <Features />
        <OrderTypes />
        <SmartMoneyMemeScan />
        <Security />
        <EcosystemLogos />
        <Cta onDownloadClick={() => setQrModalOpen(true)} />
      </main>
      <Footer />

      <QrModal isOpen={isQrModalOpen} onClose={() => setQrModalOpen(false)} />
      <ConnectModal isOpen={isConnectModalOpen} onClose={() => setConnectModalOpen(false)} />
    </div>
  );
};

export default Index;