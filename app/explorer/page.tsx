'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ListingCard } from '@/components/listing-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { featuredListings, categories } from '@/lib/data';
import { Category } from '@/types';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin,
  Home, 
  Building, 
  Car, 
  Bike, 
  Wrench, 
  Package, 
  Calendar, 
  Palmtree,
  X
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Building,
  Car,
  Bike,
  Wrench,
  Package,
  Calendar,
  Palmtree,
};

export default function ExplorerPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredListings = featuredListings.filter((listing) => {
    const matchesCategory = !selectedCategory || listing.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <div className="border-b border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-foreground">Explorer les annonces</h1>
            <p className="mt-2 text-muted-foreground">
              Trouvez ce dont vous avez besoin parmi nos milliers d&apos;annonces.
            </p>

            {/* Search Bar */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Rechercher une annonce..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 pl-10"
                />
              </div>
              <div className="relative flex-1 sm:max-w-xs">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Localisation..."
                  className="h-12 pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                className="h-12 gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtres
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={selectedCategory === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(null)}
                className="rounded-full"
              >
                Tous
              </Button>
              {categories.map((category) => {
                const Icon = iconMap[category.icon];
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className="gap-2 rounded-full"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Active filters */}
          {(selectedCategory || searchQuery) && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Filtres actifs:</span>
              {selectedCategory && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                  className="gap-1 rounded-full"
                >
                  {categories.find(c => c.id === selectedCategory)?.name}
                  <X className="h-3 w-3" />
                </Button>
              )}
              {searchQuery && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSearchQuery('')}
                  className="gap-1 rounded-full"
                >
                  &ldquo;{searchQuery}&rdquo;
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}

          {/* Results count */}
          <p className="mb-6 text-sm text-muted-foreground">
            {filteredListings.length} annonce{filteredListings.length !== 1 ? 's' : ''} trouvée{filteredListings.length !== 1 ? 's' : ''}
          </p>

          {/* Listings Grid */}
          {filteredListings.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Search className="h-12 w-12 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Aucune annonce trouvée
                </h3>
                <p className="mt-2 text-center text-muted-foreground">
                  Essayez de modifier vos filtres ou votre recherche.
                </p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery('');
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
