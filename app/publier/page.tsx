'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { categories } from '@/lib/data';
import { 
  Home, 
  Building, 
  Car, 
  Bike, 
  Wrench, 
  Package, 
  Calendar, 
  Palmtree,
  Upload,
  ImagePlus,
  Check
} from 'lucide-react';
import { Category } from '@/types';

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

export default function PublierPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [step, setStep] = useState(1);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">Publier une annonce</h1>
            <p className="mt-2 text-muted-foreground">
              Partagez votre bien avec des milliers d&apos;utilisateurs.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div 
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    step >= s 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step > s ? <Check className="h-4 w-4" /> : s}
                </div>
                {s < 3 && (
                  <div className={`h-0.5 w-12 transition-colors ${step > s ? 'bg-primary' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Category Selection */}
          {step === 1 && (
            <Card className="mt-8 border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Choisissez une catégorie</CardTitle>
                <CardDescription>
                  Sélectionnez la catégorie qui correspond le mieux à votre annonce.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {categories.map((category) => {
                    const Icon = iconMap[category.icon];
                    const isSelected = selectedCategory === category.id;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                          isSelected 
                            ? 'border-primary bg-primary/5' 
                            : 'border-transparent bg-secondary/50 hover:border-primary/20 hover:bg-secondary'
                        }`}
                      >
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                          isSelected ? 'bg-primary/20' : 'bg-primary/10'
                        }`}>
                          {Icon && <Icon className="h-6 w-6 text-primary" />}
                        </div>
                        <span className="text-sm font-medium text-foreground">{category.name}</span>
                      </button>
                    );
                  })}
                </div>
                <Button 
                  className="mt-6 w-full" 
                  disabled={!selectedCategory}
                  onClick={() => setStep(2)}
                >
                  Continuer
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <Card className="mt-8 border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Détails de l&apos;annonce</CardTitle>
                <CardDescription>
                  Renseignez les informations principales de votre annonce.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Titre de l&apos;annonce
                  </label>
                  <Input 
                    placeholder="Ex: Villa moderne avec piscine à Nice"
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Description
                  </label>
                  <textarea 
                    placeholder="Décrivez votre bien en détail..."
                    className="min-h-32 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Prix
                    </label>
                    <div className="relative">
                      <Input 
                        type="number"
                        placeholder="100"
                        className="h-12 pr-16"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        € / jour
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Localisation
                    </label>
                    <Input 
                      placeholder="Nice, France"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Retour
                  </Button>
                  <Button className="flex-1" onClick={() => setStep(3)}>
                    Continuer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Photos */}
          {step === 3 && (
            <Card className="mt-8 border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Ajoutez des photos</CardTitle>
                <CardDescription>
                  Les annonces avec photos reçoivent 5x plus de vues.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-xl border-2 border-dashed border-border bg-secondary/30 p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                      <ImagePlus className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">
                      Glissez vos photos ici
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      ou cliquez pour sélectionner des fichiers
                    </p>
                    <Button variant="outline" className="mt-4 gap-2">
                      <Upload className="h-4 w-4" />
                      Parcourir
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Retour
                  </Button>
                  <Button className="flex-1">
                    Publier l&apos;annonce
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
