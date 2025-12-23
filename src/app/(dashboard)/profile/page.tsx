"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MoveUpLeft, Pen, ArrowUpRight } from "lucide-react";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useModal } from "@/hooks/useModal";
import { InvitationModal } from "@/components/modals";
import CustomButton from "@/components/CustomButton";

function About() {
  const { open, onOpen, onOpenChange } = useModal();

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <h1>Profile page</h1>
        <p>The page is for user profile.</p>

        <>
          <CustomButton onClick={onOpen}>Inviter un collaborateur</CustomButton>

          <InvitationModal
            open={open}
            onOpenChange={onOpenChange}
            onSuccess={() => {
              console.log("Invitation envoyée !");
            }}
          />
        </>
      </div>
    </RoleGuard>
  );
}
