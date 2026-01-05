"use client";

import { Building2, Users, GraduationCap, CreditCard, MessageSquareText, TrendingUp, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useSuperAdminDashboard } from "@/hooks/super-admin";
import { Spinner } from "@/components/ui";

export default function SuperAdminDashboardPage() {
  const { data: stats, isLoading, error } = useSuperAdminDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Chargement du tableau de bord..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-destructive">Erreur lors du chargement des statistiques</p>
      </div>
    );
  }

  const formatCurrency = (valueInCents: number) => {
    const valueInEuros = valueInCents / 100;
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(valueInEuros);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="font-title text-headline md:text-subtitle text-content">
          Tableau de bord
        </h1>
        <p className="font-content text-sm md:text-base text-muted-foreground mt-1">
          Vue d&apos;ensemble de la plateforme Izzzi
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Card className="bg-primary-dark text-white border-input-normal">
          <CardContent className="p-4 md:p-6 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-content text-xs md:text-sm text-white/80">Revenus mensuels (MRR)</p>
                <p className="font-title text-2xl md:text-3xl text-white mt-2">
                  {formatCurrency(stats?.mrr || 0)}
                </p>
              </div>
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-secondary-light/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-light text-content border-input-normal">
          <CardContent className="p-4 md:p-6 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-content text-xs md:text-sm text-muted-foreground">Revenus annuels (ARR)</p>
                <p className="font-title text-2xl md:text-3xl text-content mt-2">
                  {formatCurrency(stats?.arr || 0)}
                </p>
              </div>
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-secondary-light flex items-center justify-center">
                <TrendingUp className="w-6 h-6 md:w-7 md:h-7 text-content" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        <Card className="bg-secondary-dark text-content border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <Building2 className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-content">
                {stats?.totalOrganizations || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-muted-foreground">Organisations</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background-muted border border-input-normal text-content">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-content">
                {stats?.totalUsers || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-muted-foreground">Utilisateurs</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-dark text-white border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-white">
                {stats?.totalClasses || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-white/80">Classes</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-light text-content border-input-normal">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <CreditCard className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-content">
                {stats?.activeSubscriptions || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-muted-foreground">Abonnements actifs</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background-muted border border-input-normal text-content">
          <CardContent className="p-4 md:p-5 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2 md:p-2.5 rounded-lg">
                <MessageSquareText className="w-4 h-4 md:w-5 md:h-5 text-content" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-xl md:text-2xl text-content">
                {stats?.pendingContactRequests || 0}
              </p>
              <p className="font-content text-xs md:text-sm text-muted-foreground">Demandes en attente</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg border border-input-normal p-4 md:p-6">
        <h3 className="font-title text-lg text-content mb-4">
          Actions rapides
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="/super-admin/organizations"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary-light hover:bg-secondary-dark transition-colors group"
          >
            <Building2 className="w-5 h-5 text-content" />
            <span className="font-content font-medium text-content">
              Voir les organisations
            </span>
          </a>
          <a
            href="/super-admin/contacts"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary-light hover:bg-secondary-dark transition-colors group"
          >
            <MessageSquareText className="w-5 h-5 text-content" />
            <span className="font-content font-medium text-content">
              Traiter les demandes
            </span>
          </a>
          <a
            href="/super-admin/subscriptions"
            className="flex items-center gap-3 p-4 rounded-lg bg-secondary-light hover:bg-secondary-dark transition-colors group"
          >
            <CreditCard className="w-5 h-5 text-content" />
            <span className="font-content font-medium text-content">
              Gérer les abonnements
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

