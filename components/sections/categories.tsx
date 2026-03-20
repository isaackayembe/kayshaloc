import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';
import { 
  Home, 
  Building, 
  Car, 
  Bike, 
  Wrench, 
  Package, 
  Calendar, 
  Palmtree 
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

export function Categories() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explorez par catégorie
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Trouvez exactement ce que vous cherchez parmi nos nombreuses catégories.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <Link key={category.id} href={`/explorer?category=${category.id}`}>
                <Card className="group h-full border-0 bg-secondary/50 shadow-none transition-all duration-300 hover:bg-secondary hover:shadow-md">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                      {Icon && <Icon className="h-7 w-7 text-primary" />}
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
