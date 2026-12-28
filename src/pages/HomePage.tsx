import { HeroSection } from '../components/Hero/HeroSection';
import { AboutPreviewSection } from '../components/AboutPreview/AboutPreviewSection';
import { WhatICreateSection } from '../components/WhatICreate/WhatICreateSection';
import { SelectedWorkSection } from '../components/SelectedWork/SelectedWorkSection';
import { TechStackSection } from '../components/TechStack/TechStackSection';
import { PhilosophySection } from '../components/Philosophy/PhilosophySection';
import { ConnectFooterSection } from '../components/ConnectFooter/ConnectFooterSection';

export function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <HeroSection />
      <AboutPreviewSection />
      <WhatICreateSection />
      <SelectedWorkSection />
      <TechStackSection />
      <PhilosophySection />
      <ConnectFooterSection />
    </main>
  );
}
