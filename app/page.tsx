import NodeCursor from '../components/NodeCursor';

import HeroWrapper from '../components/HeroWrapper';
import Features from '../components/Features';
import ScrollLine from '../components/ScrollLine';
import RainEffect from '../components/RainEffect';


export default function Page() {
  return (
    <>
        <NodeCursor />
      <main className="relative bg-[var(--hero-bg)] min-h-screen w-full overflow-x-hidden theme-transition">
        {/* Scroll Indicator */}
        <ScrollLine />

        {/* Content Layers */}

        <HeroWrapper /> 
        <Features />

        {/* بخش جدید افکت باران و متن پایانی */}
        <section className="relative w-full h-screen bg-[var(--hero-bg)] overflow-hidden flex items-center justify-center">
          <RainEffect />
        </section>

      </main>
    </>
  );
}