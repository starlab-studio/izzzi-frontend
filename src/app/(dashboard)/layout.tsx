"use client";

import Header from "@/components/layouts/dashboard/header";
import { Spinner } from "@/components/ui";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useAuthCheck } from "@/hooks/auth/useAuthCheck";

import { useSocket } from "@/contexts/SocketContext";

// For debug purposes
function ConnectionIndicator() {
  const { isConnected, socket } = useSocket();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`px-4 py-2 rounded-lg shadow-lg ${
          isConnected ? "bg-green-500" : "bg-red-500"
        } text-white`}
      >
        WebSocket: {isConnected ? "Connecté" : "Déconnecté"}
        {socket && ` (ID: ${socket.id})`}
      </div>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isChecking, isAuthenticated } = useAuthCheck();

  if (isChecking || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Spinner message="Chargement..." />
      </div>
    );
  }

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div className="dashboard-layout bg-background min-h-screen pb-12 px-4 sm:px-[50px] pt-[143px]">
        <Header />
        {/* <ConnectionIndicator /> */}
        {children}
      </div>
    </RoleGuard>
  );
}
