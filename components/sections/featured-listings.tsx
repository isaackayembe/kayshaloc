import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ListingCard } from '@/components/listing-card';
import { featuredListings } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export function FeaturedListings() {
  return (
    <section className="bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Annonces en vedette
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
              Découvrez nos meilleures annonces sélectionnées pour vous.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 gap-2" asChild>
            <Link href="/explorer">
              Voir tout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.slice(0, 6).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
