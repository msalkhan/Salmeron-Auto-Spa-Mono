import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HotspotBuilder } from './components/HotspotBuilder';
import { PackagesSection } from './components/PackagesSection';
import { NoTunnelGuarantee } from './components/NoTunnelGuarantee';
import { DispatchBookingSection } from './components/DispatchBookingSection';
import { FooterAndMobileBar } from './components/FooterAndMobileBar';
import type { DetailPackage } from './data/salmeronData';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<DetailPackage | null>(null);

  const handleSelectPackageFromGrid = (pkg: DetailPackage) => {
    setSelectedPackage(pkg);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-white">
      <Header />

      <main>
        <HeroSection />
        <HotspotBuilder />
        <PackagesSection
          selectedPackageId={selectedPackage?.id ?? null}
          onSelectPackage={handleSelectPackageFromGrid}
        />
        <NoTunnelGuarantee />
        <DispatchBookingSection
          selectedPackage={selectedPackage}
          onClearPackage={() => setSelectedPackage(null)}
          onPickPackage={(pkg) => setSelectedPackage(pkg)}
        />
      </main>

      <FooterAndMobileBar />
    </div>
  );
}
