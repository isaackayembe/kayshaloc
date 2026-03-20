'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Search, MapPin } from 'lucide-react';

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1080&fit=crop',
    label: 'Maisons de luxe',
  },
  {
    src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&h=1080&fit=crop',
    label: 'Voitures premium',
  },
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&h=1080&fit=crop',
    label: 'Bien-être & Spa',
  },
  {
    src: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080&fit=crop',
    label: 'Appartements modernes',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
    label: 'Fitness & Sport',
  },
  {
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&h=1080&fit=crop',
    label: 'Massage & Relaxation',
  },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explorer?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/explorer');
    }
  };

  return (
    <section className="relative h-[600px] sm:h-[650px] lg:h-[700px] overflow-hidden">
      {/* Background Images with Crossfade */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={image.src}
            alt={image.label}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        {/* Main Heading */}
        <h1 className="mb-4 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Louez tout,{' '}
          <span className="bg-gradient-to-r from-accent via-[#0891b2] to-primary bg-clip-text text-transparent">
            simplement.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mb-8 max-w-2xl text-center text-lg text-white/90 sm:text-xl">
          Maisons, voitures, services personnels... tout ce dont vous avez besoin, en un clic.
        </p>

        {/* Search Bar - Zillow Style */}
        <form onSubmit={handleSearch} className="w-full max-w-2xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
            <div className="relative flex-1">
              <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une maison, voiture, service..."
                className="h-14 w-full rounded-xl border-0 bg-white pl-12 pr-4 text-base text-foreground shadow-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:rounded-l-xl sm:rounded-r-none"
              />
            </div>
            <Button 
              type="submit"
              size="lg" 
              className="h-14 gap-2 rounded-xl px-8 text-base font-semibold shadow-xl sm:rounded-l-none sm:rounded-r-xl"
            >
              <Search className="h-5 w-5" />
              Rechercher
            </Button>
          </div>
        </form>

        {/* Quick Links */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {['Maisons', 'Voitures', 'Services', 'Bien-être'].map((category) => (
            <Link
              key={category}
              href={`/explorer?category=${category.toLowerCase()}`}
              className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              {category}
            </Link>
          ))}
        </div>

        {/* Current Image Label */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-black/40 px-4 py-1.5 text-sm text-white/80 backdrop-blur-sm">
            {heroImages[currentIndex].label}
          </span>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'w-6 bg-white' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Aller à l'image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent">
        <div className="mx-auto flex max-w-4xl justify-center gap-8 px-4 py-4 sm:gap-16 sm:py-6">
          <div className="text-center">
            <p className="text-xl font-bold text-white sm:text-2xl">10K+</p>
            <p className="text-xs text-white/70 sm:text-sm">Annonces</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white sm:text-2xl">50K+</p>
            <p className="text-xs text-white/70 sm:text-sm">Utilisateurs</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white sm:text-2xl">4.9</p>
            <p className="text-xs text-white/70 sm:text-sm">Note moyenne</p>
          </div>
        </div>
      </div>
    </section>
  );
}
