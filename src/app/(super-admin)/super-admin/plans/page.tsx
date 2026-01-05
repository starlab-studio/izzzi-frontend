"use client";

import { useState } from "react";
import { CreditCard, Edit2, Check, X, Star, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleSwitch } from "@/components/ui/toggle-switch";
import { Modal } from "@/components/ui/modal";
import { useSuperAdminPlans, useUpdatePlan } from "@/hooks/super-admin";
import { Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { PlanListItem } from "@/types/super-admin";

export default function PlansPage() {
  const { data: plans, isLoading } = useSuperAdminPlans();
  const updatePlanMutation = useUpdatePlan();
  const [editingPlan, setEditingPlan] = useState<PlanListItem | null>(null);
  const [formData, setFormData] = useState<Partial<PlanListItem>>({});

  const handleEditClick = (plan: PlanListItem) => {
    setEditingPlan(plan);
    setFormData({
      displayPrice: plan.displayPrice,
      priceSubtext: plan.priceSubtext || "",
      basePriceCents: plan.basePriceCents,
      trialPeriodDays: plan.trialPeriodDays,
      isActive: plan.isActive,
      displayOrder: plan.displayOrder,
    });
  };

  const handleSave = async () => {
    if (!editingPlan) return;

    try {
      await updatePlanMutation.mutateAsync({
        planId: editingPlan.id,
        data: {
          displayPrice: formData.displayPrice,
          priceSubtext: formData.priceSubtext || null,
          basePriceCents: formData.basePriceCents,
          trialPeriodDays: formData.trialPeriodDays,
          isActive: formData.isActive,
          displayOrder: formData.displayOrder,
        },
      });
      setEditingPlan(null);
      setFormData({});
    } catch (error) {
      console.error("Error updating plan:", error);
    }
  };

  const handleCancel = () => {
    setEditingPlan(null);
    setFormData({});
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Chargement des plans..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="font-title text-headline md:text-subtitle text-content">
          Plans d&apos;abonnement
        </h1>
        <p className="font-content text-sm md:text-base text-muted-foreground mt-1">
          Gérez les plans de tarification de la plateforme
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {plans?.map((plan) => {
          const isPremium = plan.variant === "premium";
          const getBadge = () => {
            if (plan.name === "izzzi") return "👌🏻 Izzzi";
            if (plan.name === "super-izzzi") return "🙌 Super Izzzi";
            return plan.name;
          };
          const badge = getBadge();

          return (
            <Card
              key={plan.id}
              className={cn(
                "relative overflow-hidden border-input-normal transition-all hover:shadow-md",
                isPremium
                  ? "bg-primary-light border-2"
                  : "bg-card-light"
              )}
            >
              {isPremium && (
                <div className="absolute top-4 right-4">
                  <Star className="w-5 h-5 text-primary-dark fill-primary-dark" />
                </div>)}

              <CardContent className="p-6 md:p-8 flex flex-col gap-6 md:gap-8">
                <div className="flex flex-col gap-4">
                  <div
                    className={cn(
                      "rounded-[30px] px-6 py-2 inline-flex self-start",
                      isPremium
                        ? "bg-secondary-dark"
                        : "bg-white border border-input-normal"
                    )}
                  >
                    <p className="font-title text-sm text-content">{badge}</p>
                  </div>
                </div>

                <div className="py-4 border-y border-input-normal">
                  <div className="flex items-end gap-2">
                    <h2 className="font-title text-4xl md:text-5xl text-content">
                      {plan.displayPrice}
                    </h2>
                    {plan.priceSubtext && (
                      <p className="font-content text-xs font-bold text-content mb-1">
                        {plan.priceSubtext}
                      </p>
                    )}
                  </div>
                  {plan.trialPeriodDays > 0 && (
                    <p className="font-content text-sm text-primary-dark mt-2">
                      {plan.trialPeriodDays} jour{plan.trialPeriodDays > 1 ? "s" : ""} d&apos;essai gratuit
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <Card className={cn(
                    "border-input-normal",
                    isPremium ? "bg-secondary-dark" : "bg-secondary-light"
                  )}>
                    <CardContent className="p-3 md:p-4">
                      <p className="font-title text-xl md:text-2xl text-content">
                        {plan.featuresCount}
                      </p>
                      <p className="font-content text-xs text-muted-foreground">Fonctionnalités</p>
                    </CardContent>
                  </Card>
                  <Card className={cn(
                    "border-input-normal",
                    isPremium ? "bg-secondary-dark" : "bg-secondary-light"
                  )}>
                    <CardContent className="p-3 md:p-4">
                      <p className="font-title text-xl md:text-2xl text-content">
                        {plan.pricingTiersCount}
                      </p>
                      <p className="font-content text-xs text-muted-foreground">Paliers de prix</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-input-normal">
                  <div className="flex items-center gap-2">
                    {plan.isActive ? (
                      <>
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="font-content text-sm text-green-600 font-medium">Actif</span>
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4 text-red-600" />
                        <span className="font-content text-sm text-red-600 font-medium">Inactif</span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => handleEditClick(plan)}
                    className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm px-4 py-2 h-auto flex items-center gap-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {plans?.length === 0 && (
        <div className="text-center py-12">
          <CreditCard className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
          <p className="font-content text-muted-foreground">Aucun plan configuré</p>
        </div>
      )}

      <Modal
        open={!!editingPlan}
        onOpenChange={(open) => !open && handleCancel()}
        contentProps={{ className: "max-w-2xl" }}
      >
        {editingPlan && (
          <div className="space-y-6">
            <div>
              <h2 className="font-title text-xl text-content mb-2">
                Modifier le plan {editingPlan.name === "izzzi" ? "Izzzi" : editingPlan.name === "super-izzzi" ? "Super Izzzi" : editingPlan.name}
              </h2>
              <p className="font-content text-sm text-muted-foreground">
                Modifiez les propriétés du plan d&apos;abonnement
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayPrice" className="font-content text-sm text-content">
                    Prix affiché
                  </Label>
                  <Input
                    id="displayPrice"
                    value={formData.displayPrice || ""}
                    onChange={(e) => setFormData({ ...formData, displayPrice: e.target.value })}
                    placeholder="Ex: Gratuit"
                    className="bg-white border-input-normal"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priceSubtext" className="font-content text-sm text-content">
                    Sous-texte du prix
                  </Label>
                  <Input
                    id="priceSubtext"
                    value={formData.priceSubtext || ""}
                    onChange={(e) => setFormData({ ...formData, priceSubtext: e.target.value })}
                    placeholder="Ex: /mois"
                    className="bg-white border-input-normal"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="basePriceCents" className="font-content text-sm text-content">
                    Prix de base (centimes)
                  </Label>
                  <Input
                    id="basePriceCents"
                    type="number"
                    value={formData.basePriceCents || 0}
                    onChange={(e) => setFormData({ ...formData, basePriceCents: parseInt(e.target.value) || 0 })}
                    className="bg-white border-input-normal"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="trialPeriodDays" className="font-content text-sm text-content">
                    Période d&apos;essai (jours)
                  </Label>
                  <Input
                    id="trialPeriodDays"
                    type="number"
                    value={formData.trialPeriodDays || 0}
                    onChange={(e) => setFormData({ ...formData, trialPeriodDays: parseInt(e.target.value) || 0 })}
                    className="bg-white border-input-normal"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="displayOrder" className="font-content text-sm text-content">
                    Ordre d&apos;affichage
                  </Label>
                  <Input
                    id="displayOrder"
                    type="number"
                    value={formData.displayOrder || 0}
                    onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })}
                    className="bg-white border-input-normal"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary-light rounded-lg border border-input-normal">
                <div>
                  <Label htmlFor="isActive" className="font-content text-sm font-medium text-content">
                    Plan actif
                  </Label>
                  <p className="font-content text-xs text-muted-foreground mt-1">
                    Le plan sera visible pour les utilisateurs
                  </p>
                </div>
                <ToggleSwitch
                  id="isActive"
                  checked={formData.isActive ?? false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-input-normal">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-input-normal rounded-lg font-content text-sm text-content hover:bg-secondary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={updatePlanMutation.isPending}
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={updatePlanMutation.isPending}
              >
                {updatePlanMutation.isPending ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
