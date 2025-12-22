"use client";

import { useMemberships } from "@/hooks/organization/useMemberships";
import { useSwitchOrganization } from "@/hooks/organization/useSwitchOrganization";

import { useState, useRef, useEffect } from "react";
import { Building2, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCurrentMembership } from "@/hooks/organization/useCurrentMembership";

interface OrganizationSwitcherProps {
  className?: string;
}

export function getRoleLabel(role: string): string {
  const roleMap: Record<string, string> = {
    super_admin: "Super Administrateur",
    admin: "Administrateur",
    learning_manager: "Responsable pédagogique",
  };

  return roleMap[role] || role;
}

export function OrganizationSwitcher({ className }: OrganizationSwitcherProps) {
  const { data: memberships, isLoading } = useMemberships();
  const { currentOrganizationId } = useCurrentMembership();
  const { switchOrganization } = useSwitchOrganization();

  const [isOpen, setIsOpen] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleSwitch = async (organizationId: string) => {
    if (organizationId === currentOrganizationId || isSwitching) return;

    setIsSwitching(true);
    try {
      await switchOrganization(organizationId);
      setIsOpen(false);
    } catch (error) {
      console.error("Erreur lors du changement d'organisation:", error);
      // TODO: Afficher un toast d'erreur
    } finally {
      setIsSwitching(false);
    }
  };

  if (isLoading || !memberships || memberships.length <= 1) {
    return null;
  }

  const isDisabled = isSwitching || isLoading;

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      {/* Version desktop */}
      <Button
        variant="outline"
        size="icon"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={cn(
          "hidden md:inline-flex bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto",
          isDisabled && "opacity-50 cursor-not-allowed"
        )}
        disabled={isDisabled}
        title="Changer d'organisation"
        aria-label="Changer d'organisation"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {isSwitching ? (
          <Loader2 className="size-[26px] animate-spin" />
        ) : (
          <Building2 className="size-[26px]" />
        )}
      </Button>

      {/* Version mobile */}
      <Button
        variant="outline"
        size="icon"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={cn(
          "md:hidden bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto",
          isDisabled && "opacity-50 cursor-not-allowed"
        )}
        disabled={isDisabled}
        title="Changer d'organisation"
        aria-label="Changer d'organisation"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {isSwitching ? (
          <Loader2 className="size-[20px] animate-spin" />
        ) : (
          <Building2 className="size-[20px]" />
        )}
      </Button>

      {isOpen && (
        <>
          {/* Overlay pour fermer le menu */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Menu dropdown */}
          <div
            className="absolute right-0 top-full mt-2 z-50 w-[280px] max-w-[calc(100vw-2rem)] rounded-lg border border-input-normal bg-white shadow-lg"
            role="menu"
            aria-orientation="vertical"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-semibold text-content/60 uppercase tracking-wider border-b border-input-normal mb-1">
                Organisations
              </div>

              {memberships.map((membership) => {
                const isSelected =
                  membership.organizationId === currentOrganizationId;

                return (
                  <button
                    key={membership.organizationId}
                    type="button"
                    onClick={() => handleSwitch(membership.organizationId)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors",
                      isSelected
                        ? "bg-background text-content"
                        : "hover:bg-background/50 text-content",
                      isSwitching && "opacity-50 cursor-not-allowed"
                    )}
                    disabled={isSwitching}
                    role="menuitem"
                    aria-current={isSelected ? "true" : undefined}
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <span className="font-medium text-sm truncate">
                        {membership.organization.name}
                      </span>
                      <span className="text-xs text-content/60">
                        {getRoleLabel(membership.role)}
                      </span>
                    </div>
                    {isSelected && (
                      <Check
                        className="h-4 w-4 text-primary-light flex-shrink-0 ml-2"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
