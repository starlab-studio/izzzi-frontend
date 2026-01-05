"use client";

import { useState } from "react";
import { CreditCard, Building2, Calendar, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSuperAdminSubscriptions } from "@/hooks/super-admin";
import { Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  trialing: "bg-secondary-light text-content",
  pending: "bg-primary-light text-content",
  pending_payment: "bg-primary-light text-content",
  cancelled: "bg-red-100 text-red-700",
  past_due: "bg-red-100 text-red-700",
};

const statusLabels: Record<string, string> = {
  active: "Actif",
  trialing: "Essai",
  pending: "En attente",
  pending_payment: "Paiement en attente",
  cancelled: "Annulé",
  past_due: "En retard",
};

export default function SubscriptionsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: subscriptionsData, isLoading } = useSuperAdminSubscriptions(
    statusFilter === "all" ? undefined : { status: statusFilter }
  );

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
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
    }).format(cents / 100);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Chargement des abonnements..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-title text-headline md:text-subtitle text-content">
            Abonnements
          </h1>
          <p className="font-content text-sm md:text-base text-muted-foreground mt-1">
            {subscriptionsData?.total || 0} abonnement{(subscriptionsData?.total || 0) > 1 ? "s" : ""}
          </p>
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px] bg-white border-input-normal">
            <SelectValue placeholder="Filtrer par statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="active">Actif</SelectItem>
            <SelectItem value="trialing">Essai</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="pending_payment">Paiement en attente</SelectItem>
            <SelectItem value="cancelled">Annulé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="bg-white border-input-normal">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-input-normal bg-secondary-light">
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Organisation
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Plan
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Statut
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Quantité
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Période
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Montant
                  </th>
                  <th className="text-left py-4 px-4 md:px-6 font-content font-semibold text-sm text-content">
                    Fin de période
                  </th>
                </tr>
              </thead>
              <tbody>
                {subscriptionsData?.data.map((sub) => (
                  <tr
                    key={sub.id}
                    className="border-b border-input-normal hover:bg-secondary-light/30 transition-colors"
                  >
                    <td className="py-4 px-4 md:px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-dark flex items-center justify-center shrink-0">
                          <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-content font-medium text-content">
                          {sub.organizationName}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <div className="inline-flex">
                        <span
                          className={cn(
                            "rounded-[30px] px-4 py-1.5 font-title text-xs text-content",
                            sub.planName?.toLowerCase().includes("super")
                              ? "bg-secondary-dark"
                              : "bg-white border border-input-normal"
                          )}
                        >
                          {sub.planName === "izzzi" || sub.planName?.toLowerCase().includes("izzzi")
                            ? sub.planName?.toLowerCase().includes("super")
                              ? "🙌 Super Izzzi"
                              : "👌🏻 Izzzi"
                            : sub.planName}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-lg font-content text-xs font-medium",
                          statusColors[sub.status] || "bg-background-muted text-muted-foreground"
                        )}
                      >
                        {statusLabels[sub.status] || sub.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <span className="font-content text-sm text-content">{sub.quantity} classe{sub.quantity > 1 ? "s" : ""}</span>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <span className="font-content text-sm text-content">
                        {sub.billingPeriod === "monthly" ? "Mensuel" : "Annuel"}
                      </span>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <span className="font-content font-semibold text-content">
                        {formatCurrency(sub.totalPriceCents)}
                      </span>
                    </td>
                    <td className="py-4 px-4 md:px-6">
                      <span className="font-content text-sm text-muted-foreground">
                        {formatDate(sub.currentPeriodEnd)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {subscriptionsData?.data.length === 0 && (
            <div className="text-center py-12">
              <CreditCard className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
              <p className="font-content text-muted-foreground">Aucun abonnement trouvé</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

