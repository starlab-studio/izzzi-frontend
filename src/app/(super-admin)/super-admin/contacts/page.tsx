"use client";

import { useState } from "react";
import {
  MessageSquareText,
  Clock,
  CheckCircle2,
  Archive,
  Mail,
  Phone,
  Building2,
  Users,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useContactRequests,
  useUpdateContactRequest,
  useDeleteContactRequest,
} from "@/hooks/super-admin";
import { ContactRequestStatus } from "@/services/contact.service";
import { Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";
import { ReplyContactModal } from "@/components/modals/ReplyContactModal";
import { useSendContactReply } from "@/hooks/contact/useSendContactReply";

const statusConfig = {
  [ContactRequestStatus.PENDING]: {
    label: "En attente",
    color: "bg-secondary-light text-content",
    icon: Clock,
  },
  [ContactRequestStatus.IN_PROGRESS]: {
    label: "En cours",
    color: "bg-primary-light text-content",
    icon: MessageSquareText,
  },
  [ContactRequestStatus.RESOLVED]: {
    label: "Résolu",
    color: "bg-green-100 text-green-700",
    icon: CheckCircle2,
  },
  [ContactRequestStatus.ARCHIVED]: {
    label: "Archivé",
    color: "bg-background-muted text-muted-foreground",
    icon: Archive,
  },
};

export default function ContactRequestsPage() {
  const [statusFilter, setStatusFilter] = useState<ContactRequestStatus | "all">("all");
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null>(null);

  const { data: contactsData, isLoading } = useContactRequests(
    statusFilter === "all" ? undefined : { status: statusFilter }
  );
  const updateMutation = useUpdateContactRequest();
  const deleteMutation = useDeleteContactRequest();
  const sendReplyMutation = useSendContactReply();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleStatusChange = (id: string, newStatus: ContactRequestStatus) => {
    updateMutation.mutate({ id, data: { status: newStatus } });
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette demande ?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleOpenReplyModal = (contact: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  }) => {
    setSelectedContact(contact);
    setReplyModalOpen(true);
  };

  const handleSendReply = (subject: string, message: string) => {
    if (!selectedContact) return;

    sendReplyMutation.mutate(
      {
        contactRequestId: selectedContact.id,
        subject,
        message,
      },
      {
        onSuccess: () => {
          setReplyModalOpen(false);
          setSelectedContact(null);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner message="Chargement des demandes de contact..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-title text-headline md:text-subtitle text-content">
            Demandes de contact
          </h1>
          <p className="font-content text-sm md:text-base text-muted-foreground mt-1">
            {contactsData?.total || 0} demande{(contactsData?.total || 0) > 1 ? "s" : ""}
          </p>
        </div>

        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as ContactRequestStatus | "all")}
        >
          <SelectTrigger className="w-[200px] bg-white border-input-normal">
            <SelectValue placeholder="Filtrer par statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value={ContactRequestStatus.PENDING}>En attente</SelectItem>
            <SelectItem value={ContactRequestStatus.IN_PROGRESS}>En cours</SelectItem>
            <SelectItem value={ContactRequestStatus.RESOLVED}>Résolu</SelectItem>
            <SelectItem value={ContactRequestStatus.ARCHIVED}>Archivé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {contactsData?.data.map((contact) => {
          const status = statusConfig[contact.status];
          const StatusIcon = status.icon;

          return (
            <Card key={contact.id} className="bg-white border-input-normal hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-title text-lg md:text-xl text-content">
                          {contact.firstName} {contact.lastName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <span className="flex items-center gap-2 font-content text-sm text-muted-foreground">
                            <Mail className="w-4 h-4" />
                            {contact.email}
                          </span>
                          {contact.phone && (
                            <span className="flex items-center gap-2 font-content text-sm text-muted-foreground">
                              <Phone className="w-4 h-4" />
                              {contact.phone}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-content text-xs font-medium shrink-0",
                          status.color
                        )}
                      >
                        <StatusIcon className="w-4 h-4" />
                        {status.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      {contact.organizationName && (
                        <div className="flex items-center gap-2 font-content text-sm text-content">
                          <div className="bg-secondary-light p-1.5 rounded-lg">
                            <Building2 className="w-4 h-4 text-content" />
                          </div>
                          <span>{contact.organizationName}</span>
                        </div>
                      )}
                      {contact.numberOfClasses && (
                        <div className="flex items-center gap-2 font-content text-sm text-content">
                          <div className="bg-secondary-light p-1.5 rounded-lg">
                            <Users className="w-4 h-4 text-content" />
                          </div>
                          <span>{contact.numberOfClasses} classe{contact.numberOfClasses > 1 ? "s" : ""}</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-secondary-light rounded-lg p-4 border border-input-normal">
                      <p className="font-content text-sm text-content whitespace-pre-wrap">{contact.message}</p>
                    </div>

                    {contact.notes && (
                      <div className="bg-primary-light border border-primary-dark/20 rounded-lg p-4">
                        <p className="font-content text-xs font-medium text-content mb-1">Notes internes</p>
                        <p className="font-content text-sm text-content">{contact.notes}</p>
                      </div>
                    )}

                    <div className="font-content text-xs text-muted-foreground">
                      Reçu le {formatDate(contact.createdAt)}
                      {contact.processedAt && ` • Traité le ${formatDate(contact.processedAt)}`}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 lg:flex-col lg:items-end">
                    <Select
                      value={contact.status}
                      onValueChange={(value) =>
                        handleStatusChange(contact.id, value as ContactRequestStatus)
                      }
                    >
                      <SelectTrigger className="w-[150px] bg-white border-input-normal">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ContactRequestStatus.PENDING}>En attente</SelectItem>
                        <SelectItem value={ContactRequestStatus.IN_PROGRESS}>En cours</SelectItem>
                        <SelectItem value={ContactRequestStatus.RESOLVED}>Résolu</SelectItem>
                        <SelectItem value={ContactRequestStatus.ARCHIVED}>Archivé</SelectItem>
                      </SelectContent>
                    </Select>

                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-2 hover:bg-secondary-light rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5 text-content" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            handleOpenReplyModal({
                              id: contact.id,
                              firstName: contact.firstName,
                              lastName: contact.lastName,
                              email: contact.email,
                            })
                          }
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Envoyer un email
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(contact.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {contactsData?.data.length === 0 && (
          <div className="text-center py-12">
            <MessageSquareText className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
            <p className="font-content text-muted-foreground">Aucune demande de contact</p>
          </div>
        )}
      </div>

      <ReplyContactModal
        open={replyModalOpen}
        onOpenChange={setReplyModalOpen}
        contactName={
          selectedContact
            ? `${selectedContact.firstName} ${selectedContact.lastName}`
            : undefined
        }
        contactEmail={selectedContact?.email}
        onSend={handleSendReply}
        onCancel={() => {
          setReplyModalOpen(false);
          setSelectedContact(null);
        }}
      />
    </div>
  );
}

