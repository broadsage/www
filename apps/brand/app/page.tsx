import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import SectionHeader from '@/components/ui/SectionHeader';
import AssetStudio from '@/components/sections/AssetStudio';
import ClearspaceGuide from '@/components/sections/ClearspaceGuide';
import ColorPaletteMatrix from '@/components/sections/ColorPaletteMatrix';
import TypographySpecimens from '@/components/sections/TypographySpecimens';
import GovernanceRules from '@/components/sections/GovernanceRules';
import VoiceToneGuide from '@/components/sections/VoiceToneGuide';
import Narrative from '@/components/sections/Narrative';
import PressBoilerplate from '@/components/sections/PressBoilerplate';
import Footer from '@/components/layout/Footer';

export default function BrandHomePage() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:py-8 space-y-10 sm:space-y-14 flex-1">
        <Hero />

        <section id="emblems" className="space-y-8 sm:space-y-10 scroll-mt-24">
          <SectionHeader
            number="01"
            title="Official Brand Marks & Vector Studio"
            subtitle="Download approved master vectors, app icons, and horizontal wordmarks. Never modify path geometry or proportions."
          />
          <AssetStudio />
          <ClearspaceGuide />
        </section>

        <section id="colors" className="space-y-8 sm:space-y-10 scroll-mt-24">
          <SectionHeader
            number="02"
            title="Color System & Typography"
            subtitle="Standardized design tokens with WCAG contrast compliance, copyable CSS/Tailwind snippets, and typographic hierarchy."
          />
          <ColorPaletteMatrix />
          <TypographySpecimens />
        </section>

        <section id="governance" className="space-y-8 sm:space-y-10 scroll-mt-24">
          <SectionHeader
            number="03"
            title="Brand Governance, Do's & Don'ts"
            subtitle="Strict protection of our Folded 'b' mark, trademark & forking rules, and brand voice principles."
          />
          <GovernanceRules />
          <VoiceToneGuide />
        </section>

        <section id="about" className="space-y-8 sm:space-y-10 scroll-mt-24">
          <SectionHeader
            number="04"
            title="Enterprise Mission & Press Kit"
            subtitle="Official company boilerplate, mission architecture, and one-click downloadable press assets."
          />
          <Narrative />
          <PressBoilerplate />
        </section>
      </main>

      <Footer />
    </>
  );
}
