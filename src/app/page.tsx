import { SiteChrome } from '@/components/SiteChrome';
import { Preloader } from '@/components/Preloader';
import { HeroStage } from '@/components/HeroStage';
import { QuoteSection } from '@/components/QuoteSection';
import { Partnerships } from '@/components/Partnerships';
import { Foundation } from '@/components/Foundation';
import { MakeAPlay } from '@/components/MakeAPlay';
import { SiteFooter } from '@/components/SiteFooter';

export default function Home() {
  return (
    <>
      <Preloader />
      <div id="site-content">
        <SiteChrome />
        <main id="main">
          <HeroStage />
          <QuoteSection />
          <Partnerships />
          <div className="fnd-wrap">
            <Foundation />
            <div className="fnd-spacer" aria-hidden="true" />
          </div>
          <div className="gallery-footer">
            <MakeAPlay />
            <SiteFooter />
          </div>
        </main>
      </div>
    </>
  );
}
