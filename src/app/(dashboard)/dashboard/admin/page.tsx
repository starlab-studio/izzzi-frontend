"use client";

import { Users, Building2, GraduationCap, FileQuestion } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Table, type Column } from "@/components/ui/table";
import { mockUsers, type AdminUser, type GlobalRole } from "@/data/usersData";
import { mockAdminStats } from "@/data/adminStatsData";
import { getUserStatusConfig } from "@/utils/status.utils";

export default function AdminDashboardPage() {
  const users = mockUsers;
  const stats = mockAdminStats;

  const columns: Column<AdminUser>[] = [
    {
      key: "firstName",
      label: "Prénom",
      width: "20%",
    },
    {
      key: "lastName",
      label: "Nom",
      width: "20%",
    },
    {
      key: "email",
      label: "Email",
      width: "25%",
    },
    {
      key: "role",
      label: "Rôle",
      width: "15%",
      render: (value) => {
        const roleLabels: Record<NonNullable<GlobalRole>, string> = {
          SUPER_ADMIN: "Super Administrateur",
          PLATFORM_ADMIN: "Admin plateforme",
        };
        const role = value as GlobalRole;
        if (!role) return <span className="font-content text-xs lg:text-sm text-content">N/A</span>;
        return (
          <span className="font-content text-xs lg:text-sm text-content">
            {roleLabels[role] || role}
          </span>
        );
      },
    },
    {
      key: "status",
      label: "Statut",
      width: "15%",
      render: (value) => {
        const config = getUserStatusConfig(value);
        return (
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-content ${config.bgColor} ${config.color}`}
          >
            {config.label}
          </span>
        );
      },
    },
  ];

  const handleEdit = (user: AdminUser, _index: number) => {
    // TODO: Implémenter l'édition d'utilisateur
    console.log("Edit user:", user);
  };

  const handleDelete = (user: AdminUser, _index: number) => {
    // TODO: Implémenter la suppression d'utilisateur
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${user.firstName} ${user.lastName} ?`)) {
      console.log("Delete user:", user);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-title text-2xl text-content mb-2">
          Dashboard Administrateur
        </h1>
        <p className="font-content text-sm text-muted-foreground">
          Vue d&apos;ensemble de votre plateforme
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-secondary-dark text-content border-input-normal">
          <CardContent className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2.5 rounded-lg">
                <Users className="w-5 h-5 text-content" />
              </div>
              <div className="flex items-center gap-1 font-content font-semibold text-[10px] text-tertiary">

              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-2xl text-content">{stats.totalUsers}</p>
              <p className="font-content text-sm text-muted-foreground">Utilisateurs</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-dark text-white border-input-normal">
          <CardContent className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2.5 rounded-lg">
                <Building2 className="w-5 h-5 text-content" />
              </div>
              <div className="flex items-center gap-1 font-content font-semibold text-[10px] text-tertiary">

              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-2xl text-white">{stats.totalOrganizations}</p>
              <p className="font-content text-sm text-white/80">Organisations</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background-muted border border-input-normal text-content">
          <CardContent className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2.5 rounded-lg">
                <GraduationCap className="w-5 h-5 text-content" />
              </div>
              <div className="flex items-center gap-1 font-content font-semibold text-[10px] text-tertiary">
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-2xl text-content">{stats.totalClasses}</p>
              <p className="font-content text-sm text-muted-foreground">Classes</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary-light text-content border-input-normal">
          <CardContent className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="bg-secondary-light p-2.5 rounded-lg">
                <FileQuestion className="w-5 h-5 text-content" />
              </div>
              <div className="flex items-center gap-1 font-content font-semibold text-[10px] text-tertiary">
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-2xl text-content">{stats.totalQuizzes}</p>
              <p className="font-content text-sm text-muted-foreground">Quizzes</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="mb-4">
          <h2 className="font-title text-lg text-content">Utilisateurs</h2>
          <p className="font-content text-sm text-muted-foreground mt-1">
            Liste de tous les utilisateurs de la plateforme
          </p>
        </div>
        <Table<AdminUser>
          data={users}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
          showActions={true}
          editableRows={false}
        />
      </div>
    </div>
  );
}
