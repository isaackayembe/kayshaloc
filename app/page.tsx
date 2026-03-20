import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/hero';
import { Categories } from '@/components/sections/categories';
import { FeaturedListings } from '@/components/sections/featured-listings';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Testimonials } from '@/components/sections/testimonials';
import { CTA } from '@/components/sections/cta';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Categories />
        <FeaturedListings />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
