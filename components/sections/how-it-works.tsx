import { howItWorks } from '@/lib/data';
import { Search, CalendarCheck, Sparkles } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  CalendarCheck,
  Sparkles,
};

export function HowItWorks() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Comment ça marche ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Louer n&apos;a jamais été aussi simple. Suivez ces trois étapes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {howItWorks.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <div key={step.id} className="relative text-center">
                {/* Connector line */}
                {index < howItWorks.length - 1 && (
                  <div className="absolute left-1/2 top-10 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-primary/10 sm:block" />
                )}
                
                {/* Step number */}
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                  <div className="absolute inset-0 rounded-2xl bg-primary/10" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25">
                    {Icon && <Icon className="h-8 w-8 text-primary-foreground" />}
                  </div>
                  <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background text-sm font-bold text-primary shadow-md">
                    {step.id}
                  </div>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
