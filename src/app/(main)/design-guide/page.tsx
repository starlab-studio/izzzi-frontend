"use client";

import * as React from "react";
import {
  MessageModal,
  AlertsModal,
  NotificationsModal,
  CgvModal,
  FeedbackSummaryModal,
  DeleteAccountModal,
  LoaderModal,
} from "@/components/modals";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleSwitch } from "@/components/ui/toggle-switch";

export default function BrouillonsPage() {
  const [messageModalOpen, setMessageModalOpen] = React.useState(false);
  const [alertsModalOpen, setAlertsModalOpen] = React.useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = React.useState(false);
  const [cgvModalOpen, setCgvModalOpen] = React.useState(false);
  const [feedbackSummaryModalOpen, setFeedbackSummaryModalOpen] = React.useState(false);
  const [deleteAccountModalOpen, setDeleteAccountModalOpen] = React.useState(false);
  const [loaderModalOpen, setLoaderModalOpen] = React.useState(false);
  const [showSuccessToast, setShowSuccessToast] = React.useState(false);
  
  // States for UI components
  const [selectValue, setSelectValue] = React.useState("option1");
  const [toggleValue, setToggleValue] = React.useState(false);

  // Exemples de données pour les alertes
  const [alerts, setAlerts] = React.useState([
    {
      id: "1",
      number: "Alerte 1/3",
      content:
        "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
      timestamp: "Il y a 2 heures",
      isProcessed: false,
    },
    {
      id: "2",
      number: "Alerte 2/3",
      content:
        "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
      timestamp: "Il y a 2 heures",
      isProcessed: false,
    },
    {
      id: "3",
      number: "Alerte 3/3",
      content:
        "Ricotta Chicago Aussie extra pie. Ranch parmesan anchovies sautéed lovers red Chicago stuffed.",
      timestamp: "Il y a 2 heures",
      isProcessed: false,
    },
  ]);

  const handleMarkAsProcessed = (alertId: string, processed: boolean) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, isProcessed: processed } : alert
      )
    );
  };

  // Exemples de données pour les notifications
  const [notifications, setNotifications] = React.useState([
    {
      id: "1",
      type: "negative" as const,
      courseName: "UI design",
      teacherName: "Kathleen Alcini",
      timestamp: "6 juin à 10:00",
      isRead: false,
    },
    {
      id: "2",
      type: "positive" as const,
      courseName: "Marketing digital intergénérationnel",
      teacherName: "Yoann Coualan",
      timestamp: "6 juin à 10:00",
      isRead: false,
    },
    {
      id: "3",
      type: "negative" as const,
      courseName: "UI design",
      teacherName: "Kathleen Alcini",
      timestamp: "6 juin à 10:00",
      isRead: false,
    },
  ]);

  const handleMarkNotificationAsRead = (notificationId: string, read: boolean) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: read }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true }))
    );
  };

  const handleSendMessage = (subject: string, message: string) => {
    console.log("Message envoyé :", { subject, message });
    alert(`Message envoyé !\n\nObjet: ${subject}\n\nMessage: ${message}`);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-title text-content mb-4">
            Design Guide
          </h1>
          <p className="text-lg font-content text-muted-foreground">
            Testez les composants UI et modals du projet
          </p>
        </div>

        {/* UI Components Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-title text-content mb-6">
            Composants UI
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Select Component */}
            <Card className="p-6">
              <h3 className="text-2xl font-title text-content mb-4">
                Select
              </h3>
              <p className="font-content text-muted-foreground mb-6">
                Composant dropdown avec Radix UI pour la sélection d'options.
              </p>

              <Select value={selectValue} onValueChange={setSelectValue}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionnez une option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option1">Option 1</SelectItem>
                  <SelectItem value="option2">Option 2</SelectItem>
                  <SelectItem value="option3">Option 3</SelectItem>
                  <SelectItem value="option4">Option 4</SelectItem>
                </SelectContent>
              </Select>

              <div className="mt-4 p-3 bg-background rounded-lg">
                <p className="text-sm font-content text-content">
                  Valeur sélectionnée : <span className="font-bold">{selectValue}</span>
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold mb-2 text-sm">Exemple d'utilisation :</h4>
                <pre className="bg-background p-3 rounded-lg border border-input-normal overflow-x-auto text-xs">
{`<Select value={value} onValueChange={setValue}>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Sélectionnez..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>`}
                </pre>
              </div>
            </Card>

            {/* ToggleSwitch Component */}
            <Card className="p-6">
              <h3 className="text-2xl font-title text-content mb-4">
                ToggleSwitch
              </h3>
              <p className="font-content text-muted-foreground mb-6">
                Composant switch toggle avec Radix UI pour les options on/off.
              </p>

              <div className="flex items-center gap-4">
                <ToggleSwitch checked={toggleValue} onCheckedChange={setToggleValue} />
                <span className="font-content text-content">
                  {toggleValue ? "Activé" : "Désactivé"}
                </span>
              </div>

              <div className="mt-4 p-3 bg-background rounded-lg">
                <p className="text-sm font-content text-content">
                  État : <span className="font-bold">{toggleValue ? "ON" : "OFF"}</span>
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold mb-2 text-sm">Exemple d'utilisation :</h4>
                <pre className="bg-background p-3 rounded-lg border border-input-normal overflow-x-auto text-xs">
{`<div className="flex items-center gap-4">
  <ToggleSwitch 
    checked={checked} 
    onCheckedChange={setChecked} 
  />
  <span>{checked ? "Activé" : "Désactivé"}</span>
</div>`}
                </pre>
              </div>
            </Card>
          </div>
        </div>

        {/* Modals Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-title text-content mb-6">
            Modals
          </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Notifications Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Notifications
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal pour gérer les notifications avec onglets Non lues / Lues.
            </p>

            <Button
              onClick={() => setNotificationsModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <NotificationsModal
              open={notificationsModalOpen}
              onOpenChange={setNotificationsModalOpen}
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationAsRead}
              onMarkAllAsRead={handleMarkAllAsRead}
            />
          </Card>

          {/* Alerts Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Alertes
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal pour gérer les alertes d'un cours avec liste scrollable.
            </p>

            <Button
              onClick={() => setAlertsModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <AlertsModal
              open={alertsModalOpen}
              onOpenChange={setAlertsModalOpen}
              courseName="UI Design"
              courseCode="B3UI"
              teacherName="Kathleen Alcini"
              alerts={alerts}
              showSuccessToast={showSuccessToast}
              onComment={(alertId) => {
                console.log("Commenter:", alertId);
                alert(`Commenter l'alerte ${alertId}`);
              }}
              onSendMessage={(alertId) => {
                console.log("Envoyer message:", alertId);
                setShowSuccessToast(true);
                setTimeout(() => setShowSuccessToast(false), 3000);
              }}
              onMarkAsProcessed={handleMarkAsProcessed}
            />
          </Card>

          {/* Message Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Message
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal pour envoyer des messages aux étudiants.
            </p>

            <Button
              onClick={() => setMessageModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <MessageModal
              open={messageModalOpen}
              onOpenChange={setMessageModalOpen}
              defaultSubject="Suite à vos retours sur le cours UI design"
              defaultMessage={`Bonjour à tous,

Plusieurs retours ont mis en lumière un manque de clarté sur certaines consignes de rendu.

Nous restons disponibles pour vous accompagner au mieux.

À très bientôt,
L'équipe pédagogique`}
              onSend={handleSendMessage}
            />
          </Card>

          {/* CGV Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal CGV
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal pour afficher les Conditions Générales de Vente.
            </p>

            <Button
              onClick={() => setCgvModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <CgvModal
              open={cgvModalOpen}
              onOpenChange={setCgvModalOpen}
              onPrivacyPolicyClick={() => {
                console.log("Naviguer vers la politique de confidentialité");
                alert("Naviguer vers la politique de confidentialité");
              }}
            />
          </Card>

          {/* Feedback Summary Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Synthèse des retours
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal pour afficher une synthèse des retours.
            </p>

            <Button
              onClick={() => setFeedbackSummaryModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <FeedbackSummaryModal
              open={feedbackSummaryModalOpen}
              onOpenChange={setFeedbackSummaryModalOpen}
              summary="Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna extra. Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna extra."
            />
          </Card>

          {/* Delete Account Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Suppression de compte
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal de confirmation pour supprimer un compte.
            </p>

            <Button
              onClick={() => setDeleteAccountModalOpen(true)}
              className="w-full"
            >
              Ouvrir
            </Button>

            <DeleteAccountModal
              open={deleteAccountModalOpen}
              onOpenChange={setDeleteAccountModalOpen}
              onConfirm={() => {
                console.log("Compte supprimé");
                alert("Compte supprimé !");
              }}
              onCancel={() => {
                console.log("Suppression annulée");
              }}
            />
          </Card>

          {/* Loader Modal */}
          <Card className="p-6">
            <h2 className="text-2xl font-title text-content mb-4">
              Modal Loader
            </h2>
            <p className="font-content text-muted-foreground mb-6">
              Modal de chargement avec spinner animé.
            </p>

            <Button
              onClick={() => {
                setLoaderModalOpen(true);
                // Fermer automatiquement après 3 secondes pour la démo
                setTimeout(() => setLoaderModalOpen(false), 3000);
              }}
              className="w-full"
            >
              Ouvrir
            </Button>

            <LoaderModal
              open={loaderModalOpen}
              onOpenChange={setLoaderModalOpen}
              title="Votre matière a bien été ajoutée."
              subtitle="Redirection en cours…"
            />
          </Card>
          </div>
        </div>

        {/* Instructions Section */}
        <Card className="mt-8 p-6 bg-secondary-light border-secondary-dark">
          <h3 className="text-xl font-title text-content mb-4">
            Comment utiliser les modals
          </h3>
          <div className="space-y-4 font-content text-content">
            <div>
              <h4 className="font-semibold mb-2">1. Importer les composants :</h4>
              <pre className="bg-white p-4 rounded-8px border border-input-normal overflow-x-auto text-sm">
{`import {
  MessageModal,
  AlertsModal,
  NotificationsModal,
  CgvModal,
  FeedbackSummaryModal,
  DeleteAccountModal,
  LoaderModal
} from "@/components/modals";`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold mb-2">2. Exemples d'utilisation :</h4>
              <pre className="bg-white p-4 rounded-8px border border-input-normal overflow-x-auto text-sm">
{`// MessageModal
<MessageModal
  open={open}
  onOpenChange={setOpen}
  defaultSubject="Votre sujet"
  defaultMessage="Votre message"
  onSend={(subject, message) => {}}
/>

// AlertsModal
<AlertsModal
  open={open}
  onOpenChange={setOpen}
  courseName="UI Design"
  alerts={alerts}
  onComment={(id) => {}}
  onSendMessage={(id) => {}}
/>

// NotificationsModal
<NotificationsModal
  open={open}
  onOpenChange={setOpen}
  notifications={notifications}
  onMarkAsRead={(id, read) => {}}
/>

// CgvModal
<CgvModal
  open={open}
  onOpenChange={setOpen}
  onPrivacyPolicyClick={() => {}}
/>

// FeedbackSummaryModal
<FeedbackSummaryModal
  open={open}
  onOpenChange={setOpen}
  summary="Votre synthèse ici..."
  onClose={() => {}}
/>

// DeleteAccountModal
<DeleteAccountModal
  open={open}
  onOpenChange={setOpen}
  onConfirm={() => {}}
  onCancel={() => {}}
/>

// LoaderModal
<LoaderModal
  open={open}
  onOpenChange={setOpen}
  title="Votre matière a bien été ajoutée."
  subtitle="Redirection en cours…"
/>`}
              </pre>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
