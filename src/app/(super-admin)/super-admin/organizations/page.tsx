"use client";

import { useState } from "react";
import { Building2, Search, Users, GraduationCap, ChevronRight, Calendar, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useOrganizations, useOrganizationDetails } from "@/hooks/super-admin";
import { Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function OrganizationsPage() {
  const [search, setSearch] = useState("");
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);

  const { data: organizationsData, isLoading } = useOrganizations({ search, limit: 50 });
  const { data: orgDetails, isLoading: isLoadingDetails } = useOrganizationDetails(selectedOrgId);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "trialing":
        return "bg-secondary-light text-content";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-background-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Actif";
      case "trialing":
        return "Essai";
      case "cancelled":
        return "Annulé";
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Chargement des organisations..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-title text-headline md:text-subtitle text-content">
            Organisations
          </h1>
          <p className="font-content text-sm md:text-base text-muted-foreground mt-1">
            {organizationsData?.total || 0} organisation{organizationsData?.total !== 1 ? "s" : ""} enregistrée{organizationsData?.total !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Rechercher une organisation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-white border-input-normal"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-1 space-y-3">
          {organizationsData?.data.map((org) => (
            <Card
              key={org.id}
              className={cn(
                "cursor-pointer transition-all duration-200 hover:shadow-md border-input-normal",
                selectedOrgId === org.id
                  ? "ring-2 ring-primary-dark border-primary-dark bg-secondary-light/30"
                  : "bg-white hover:bg-secondary-light/50"
              )}
              onClick={() => setSelectedOrgId(org.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary-dark flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-content font-semibold text-content truncate">{org.name}</p>
                      <p className="font-content text-xs text-muted-foreground">
                        {org.membersCount} membre{org.membersCount > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={cn(
                    "w-5 h-5 shrink-0",
                    selectedOrgId === org.id ? "text-primary-dark" : "text-muted-foreground"
                  )} />
                </div>
              </CardContent>
            </Card>
          ))}

          {organizationsData?.data.length === 0 && (
            <div className="text-center py-12">
              <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
              <p className="font-content text-muted-foreground">Aucune organisation trouvée</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          {selectedOrgId ? (
            isLoadingDetails ? (
              <div className="flex items-center justify-center h-96">
                <Spinner message="Chargement des détails..." />
              </div>
            ) : orgDetails ? (
              <div className="space-y-4 md:space-y-6">
                <Card className="bg-white border-input-normal">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg bg-primary-dark flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6 md:w-8 md:h-8 text-white" />
                        </div>
                        <div>
                          <h2 className="font-title text-xl md:text-2xl text-content">
                            {orgDetails.name}
                          </h2>
                          <p className="font-content text-sm text-muted-foreground">/{orgDetails.slug}</p>
                        </div>
                      </div>
                      {orgDetails.subscription && (
                        <span
                          className={cn(
                            "px-3 py-1 rounded-full font-content text-xs md:text-sm font-medium",
                            getStatusColor(orgDetails.subscription.status)
                          )}
                        >
                          {getStatusLabel(orgDetails.subscription.status)}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                      <Card className="bg-secondary-dark text-content border-input-normal">
                        <CardContent className="p-4 flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <div className="bg-secondary-light p-2 rounded-lg">
                              <Users className="w-4 h-4 text-content" />
                            </div>
                            <p className="font-content text-xs text-muted-foreground">Membres</p>
                          </div>
                          <p className="font-title text-xl md:text-2xl text-content">
                            {orgDetails.membersCount}
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-primary-dark text-white border-input-normal">
                        <CardContent className="p-4 flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <div className="bg-secondary-light p-2 rounded-lg">
                              <GraduationCap className="w-4 h-4 text-content" />
                            </div>
                            <p className="font-content text-xs text-white/80">Classes</p>
                          </div>
                          <p className="font-title text-xl md:text-2xl text-white">
                            {orgDetails.classesCount}
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-background-muted border border-input-normal text-content">
                        <CardContent className="p-4 flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <div className="bg-secondary-light p-2 rounded-lg">
                              <Calendar className="w-4 h-4 text-content" />
                            </div>
                            <p className="font-content text-xs text-muted-foreground">Créée le</p>
                          </div>
                          <p className="font-content text-sm md:text-base font-medium text-content">
                            {formatDate(orgDetails.createdAt)}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                {orgDetails.subscription && (
                  <Card className="bg-white border-input-normal">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <CreditCard className="w-5 h-5 text-primary-dark" />
                        <h3 className="font-title text-lg text-content">Abonnement</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-secondary-light rounded-lg p-4">
                          <p className="font-content text-xs text-muted-foreground mb-1">Plan</p>
                          <p className="font-content font-medium text-content">
                            {orgDetails.subscription.planName}
                          </p>
                        </div>
                        <div className="bg-secondary-light rounded-lg p-4">
                          <p className="font-content text-xs text-muted-foreground mb-1">Quantité</p>
                          <p className="font-content font-medium text-content">
                            {orgDetails.subscription.quantity} classe{orgDetails.subscription.quantity > 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="bg-secondary-light rounded-lg p-4">
                          <p className="font-content text-xs text-muted-foreground mb-1">Période</p>
                          <p className="font-content font-medium text-content">
                            {orgDetails.subscription.billingPeriod === "monthly"
                              ? "Mensuel"
                              : "Annuel"}
                          </p>
                        </div>
                        <div className="bg-secondary-light rounded-lg p-4">
                          <p className="font-content text-xs text-muted-foreground mb-1">Montant</p>
                          <p className="font-content font-medium text-content">
                            {formatCurrency(orgDetails.subscription.totalPriceCents)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card className="bg-white border-input-normal">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-5 h-5 text-primary-dark" />
                      <h3 className="font-title text-lg text-content">
                        Membres ({orgDetails.members.length})
                      </h3>
                    </div>
                    <div className="space-y-2">
                      {orgDetails.members.map((member, index) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-3 bg-secondary-light rounded-lg border border-input-normal"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-primary-dark flex items-center justify-center text-white font-content font-bold text-sm shrink-0">
                              {member.firstName?.[0]}
                              {member.lastName?.[0]}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-content font-medium text-content">
                                {member.firstName} {member.lastName}
                              </p>
                              <p className="font-content text-xs text-muted-foreground truncate">{member.email}</p>
                            </div>
                          </div>
                          <span
                            className={cn(
                              "px-2 py-1 rounded-lg font-content text-xs font-medium shrink-0",
                              member.role === "admin"
                                ? "bg-primary-dark text-white"
                                : "bg-background-muted text-content"
                            )}
                          >
                            {member.role === "admin" ? "Admin" : "Éditeur"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : null
          ) : (
            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-lg border border-input-normal">
              <Building2 className="w-16 h-16 mb-4 text-muted-foreground/30" />
              <p className="font-content text-muted-foreground">Sélectionnez une organisation pour voir ses détails</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

