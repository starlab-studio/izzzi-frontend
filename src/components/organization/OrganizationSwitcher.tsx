"use client";

import { useState, useRef, useEffect } from 'react';
import { Building2, Check } from 'lucide-react';
import { useOrganization } from '@/contexts/OrganizationContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface OrganizationSwitcherProps {
  className?: string;
}

export function OrganizationSwitcher({ className }: OrganizationSwitcherProps) {
  const { organizations, currentOrganization, switchOrganization, isLoading } = useOrganization();
  const [isOpen, setIsOpen] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  if (!currentOrganization || organizations.length <= 1) {
    return null;
  }

  const handleSwitch = async (organizationId: number) => {
    if (organizationId === currentOrganization?.organizationId || isSwitching) return;
    
    setIsSwitching(true);
    try {
      await switchOrganization(organizationId);
      setIsOpen(false);
    } catch (error) {
      console.error('Erreur lors du changement d\'organisation:', error);
    } finally {
      setIsSwitching(false);
    }
  };

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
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
          (isSwitching || isLoading) && "opacity-50 cursor-not-allowed"
        )}
        disabled={isSwitching || isLoading}
        title="Changer d'organisation"
      >
        <Building2 className="size-[26px]" />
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
          (isSwitching || isLoading) && "opacity-50 cursor-not-allowed"
        )}
        disabled={isSwitching || isLoading}
        title="Changer d'organisation"
      >
        <Building2 className="size-[20px]" />
      </Button>

      {isOpen && (
        <>
          {/* Overlay pour fermer le menu */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu dropdown */}
          <div className="absolute right-0 top-full mt-2 z-50 w-[280px] rounded-lg border border-input-normal bg-white shadow-lg">
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-semibold text-content/60 uppercase tracking-wider border-b border-input-normal mb-1">
                Organisations
              </div>
              {organizations.map((org) => {
                const isSelected = org.organizationId === currentOrganization.organizationId;
                return (
                  <button
                    key={org.organizationId}
                    type="button"
                    onClick={() => handleSwitch(org.organizationId)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors",
                      isSelected
                        ? "bg-background text-content"
                        : "hover:bg-background/50 text-content"
                    )}
                    disabled={isSwitching}
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <span className="font-medium text-sm truncate">
                        {org.organization.name}
                      </span>
                      <span className="text-xs text-content/60 capitalize">
                        {org.role === 'admin' ? 'Administrateur' : 'Responsable pédagogique'}
                      </span>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary-light flex-shrink-0 ml-2" />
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

