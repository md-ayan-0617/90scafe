import React from 'react';
import { VinylWallHero } from '../components/hero/VinylWallHero';
import { Cafe360Tour } from '../components/Cafe360Tour';
import { MalgudiMuralSection } from '../components/sections/MalgudiMuralSection';
import { TurntableSection } from '../components/three/TurntableSection';
import { PinnedMenuDeck } from '../components/sections/PinnedMenuDeck';
import { AcousticStageSection } from '../components/sections/AcousticStageSection';
import { ManifestoSection } from '../components/sections/ManifestoSection';
import { LookbookSection } from '../components/sections/LookbookSection';
import { ScrapbookBoard } from '../components/sections/ScrapbookBoard';
import { ReviewsSection } from '../components/sections/ReviewsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <VinylWallHero />
      <Cafe360Tour />
      <PinnedMenuDeck />
      <MalgudiMuralSection />
      <TurntableSection />
      <AcousticStageSection />
      <ManifestoSection />
      <LookbookSection
        limit={6}
        kicker="05 / POLAROID LOOKBOOK • BHILAI"
        title="ATMOSPHERE & FOOD CLOSE-UPS."
      />
      <ScrapbookBoard />
      <ReviewsSection />
    </>
  );
};
