import NodeCursor from '../components/NodeCursor';
import Header from '../components/Header';
import HeroWrapper from '../components/HeroWrapper';
import Features from '../components/Features';
import ScrollLine from '../components/ScrollLine';
import RainEffect from '../components/RainEffect';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <>
        <NodeCursor />
      <main className="relative bg-black min-h-screen w-full overflow-x-hidden">
        {/* Scroll Indicator */}
        <ScrollLine />

        {/* Content Layers */}
        <Header />
        <HeroWrapper /> 
        <Features />

        {/* بخش جدید افکت باران و متن پایانی */}
        <section className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
          <RainEffect />
        </section>
        <Footer />
      </main>
    </>
  );
}