import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Package, 
  Eye, 
  MessageSquare, 
  TrendingUp,
  ArrowRight,
  Plus
} from 'lucide-react';

const stats = [
  { 
    name: 'Annonces actives', 
    value: '12', 
    change: '+2 ce mois',
    icon: Package,
    trend: 'up'
  },
  { 
    name: 'Vues totales', 
    value: '2,847', 
    change: '+12% vs mois dernier',
    icon: Eye,
    trend: 'up'
  },
  { 
    name: 'Messages reçus', 
    value: '24', 
    change: '5 non lus',
    icon: MessageSquare,
    trend: 'neutral'
  },
  { 
    name: 'Revenus ce mois', 
    value: '1,250€', 
    change: '+8% vs mois dernier',
    icon: TrendingUp,
    trend: 'up'
  },
];

const recentActivity = [
  { 
    id: 1,
    type: 'view',
    message: 'Votre annonce "Villa moderne avec piscine" a reçu 15 nouvelles vues',
    time: 'Il y a 2 heures'
  },
  { 
    id: 2,
    type: 'message',
    message: 'Nouveau message de Marie concernant "Tesla Model 3"',
    time: 'Il y a 5 heures'
  },
  { 
    id: 3,
    type: 'booking',
    message: 'Réservation confirmée pour "Appartement Haussmannien"',
    time: 'Hier'
  },
  { 
    id: 4,
    type: 'view',
    message: 'Votre annonce "Service de jardinage" a été mise en favoris',
    time: 'Il y a 2 jours'
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Tableau de bord
          </h1>
          <p className="mt-1 text-muted-foreground">
            Bienvenue, Jean ! Voici un aperçu de votre activité.
          </p>
        </div>
        <Button className="gap-2" asChild>
          <Link href="/publier">
            <Plus className="h-4 w-4" />
            Nouvelle annonce
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Activité récente</CardTitle>
          <Button variant="ghost" size="sm" className="gap-1 text-primary">
            Voir tout
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div 
                key={activity.id} 
                className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-accent/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  {activity.type === 'view' && <Eye className="h-5 w-5 text-primary" />}
                  {activity.type === 'message' && <MessageSquare className="h-5 w-5 text-primary" />}
                  {activity.type === 'booking' && <Package className="h-5 w-5 text-primary" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground">Gérer vos annonces</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Modifiez, mettez en pause ou supprimez vos annonces existantes.
            </p>
            <Button variant="outline" size="sm" className="mt-4 gap-2" asChild>
              <Link href="/dashboard/listings">
                Voir mes annonces
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground">Répondre aux messages</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Vous avez 5 messages non lus. Répondez rapidement pour augmenter vos chances.
            </p>
            <Button variant="outline" size="sm" className="mt-4 gap-2" asChild>
              <Link href="/dashboard/messages">
                Voir les messages
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground">Compléter votre profil</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Un profil complet inspire confiance. Ajoutez une photo et une description.
            </p>
            <Button variant="outline" size="sm" className="mt-4 gap-2" asChild>
              <Link href="/dashboard/settings">
                Modifier le profil
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
