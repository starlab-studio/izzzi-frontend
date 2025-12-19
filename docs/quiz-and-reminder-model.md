# Modèle Complet : Quiz et Gestion de Relance

## 📋 Table des matières

1. [Modèle de Base de Données](#modèle-de-base-de-données)
2. [Routes API](#routes-api)
3. [Fonctionnalités](#fonctionnalités)
4. [Workflows](#workflows)
5. [Requêtes SQL Utiles](#requêtes-sql-utiles)

---

## 🗄️ Modèle de Base de Données

**Note importante sur la table `student` :**

La table `student` (référencée dans `db.txt`) ne contient **QUE l'email** de l'étudiant. Elle ne contient **pas** de prénom (`firstname`) ni de nom (`lastname`). Lors de la création d'une classe, seul l'email est demandé pour chaque étudiant.

Cette contrainte impacte :
- Les réponses API : l'objet `student` ne contient que `id` et `email`
- Les emails de relance : ils ne peuvent pas être personnalisés avec un prénom/nom
- Les requêtes SQL : elles ne doivent pas utiliser `firstname` ou `lastname` pour les étudiants

### 1. Table `quiz` (modifiée)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                quiz                                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  id (INT)                        │ Identifiant unique du questionnaire          │
│     type (ENUM)                     │ Type ('during_course', 'after_course')       │
│     title (VARCHAR(255))            │ Titre du questionnaire                        │
│     slug (VARCHAR(255))             │ Identifiant URL-friendly (UNIQUE)            │
│     status (ENUM)                   │ Statut ('draft', 'active', 'archived')       │
│     qr_code_url (VARCHAR(500))      │ URL du QR code du questionnaire (UNIQUE)     │
│     public_url (VARCHAR(500))       │ URL publique du questionnaire (UNIQUE)      │
│     requires_email (BOOLEAN)        │ Email obligatoire dans le formulaire         │
│     email_validation (ENUM)         │ Validation ('none', 'domain', 'student_list')│
│     allowed_email_domain (VARCHAR)  │ Domaine autorisé si email_validation='domain' │
│     activated_at (DATETIME)         │ Date d'activation du questionnaire            │
│     expires_at (DATETIME)           │ Date d'expiration du questionnaire            │
│     created_at (TIMESTAMP)          │ Date de création                             │
│     updated_at (TIMESTAMP)          │ Date de modification                         │
│ FK  subject_has_class_subject_id   │ Matière associée au questionnaire            │
│ FK  subject_has_class_class_id      │ Classe associée au questionnaire              │
│ FK  user_id (INT)                   │ Utilisateur créateur                         │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `UNIQUE KEY uk_quiz_slug (slug)`
- `UNIQUE KEY uk_quiz_public_url (public_url)`
- `INDEX idx_quiz_status (status)`
- `INDEX idx_quiz_class_subject (subject_has_class_subject_id, subject_has_class_class_id)`

### 2. Table `question` (existante, à vérifier)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              question                                               │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  id (INT)                        │ Identifiant unique de la question            │
│     text (TEXT)                     │ Texte de la question                         │
│     type (ENUM)                     │ Type ('text', 'multiple_choice', 'rating')   │
│     options (JSON)                  │ Options pour questions à choix multiples     │
│     order_index (INT)               │ Ordre d'affichage de la question              │
│     is_required (BOOLEAN)           │ Question obligatoire ou non                  │
│     validation_rules (JSON)         │ Règles de validation (min, max, pattern...)  │
│     created_at (TIMESTAMP)          │ Date de création                             │
│     updated_at (TIMESTAMP)          │ Date de modification                         │
│ FK  quiz_id (INT)                   │ Questionnaire parent                         │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `INDEX idx_question_quiz (quiz_id, order_index)`

### 3. Table `response` (modifiée)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                               response                                              │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  id (INT)                        │ Identifiant unique de la réponse             │
│     submitted_at (DATETIME)         │ Date de soumission de la réponse             │
│     respondent_ip (VARCHAR(45))     │ Adresse IP du répondant                     │
│     user_agent (TEXT)               │ User agent du navigateur du répondant        │
│     score_numeric (DECIMAL(5,2))     │ Score numérique de la réponse                │
│     is_flagged (BOOLEAN)            │ Réponse signalée ou non                      │
│     respondent_email (VARCHAR(255)) │ Email du répondant (saisi dans le formulaire)│
│     is_anonymous (BOOLEAN)          │ Réponse anonyme ou non (défaut: false)       │
│     created_at (TIMESTAMP)          │ Date de création                             │
│ FK  quiz_id (INT)                   │ Questionnaire concerné                       │
│ FK  student_id (INT)                │ Étudiant concerné (NULL si email non reconnu)│
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `INDEX idx_response_quiz (quiz_id, submitted_at)`
- `INDEX idx_response_student (student_id)`
- `INDEX idx_response_email (respondent_email)`
- `INDEX idx_response_anonymous (is_anonymous)`

**Note sur `score_numeric` :**

Le champ `score_numeric` sert à stocker un **score global calculé** à partir des réponses numériques du questionnaire. Il est utile pour :

1. **Calcul de statistiques rapides** : Permet de calculer facilement la moyenne, médiane, ou autres métriques sans avoir à parcourir toutes les `student_answer`
   ```sql
   -- Exemple : Calculer la moyenne des scores
   SELECT AVG(score_numeric) FROM response WHERE quiz_id = ?;
   ```

2. **Tri et filtrage** : Permet de trier rapidement les réponses par score (du plus positif au plus négatif, ou inversement)
   ```sql
   -- Exemple : Trier les réponses par score décroissant
   SELECT * FROM response WHERE quiz_id = ? ORDER BY score_numeric DESC;
   ```

3. **Alertes automatiques** : Utilisé par le système d'IA pour détecter les signaux faibles (scores très bas ou très élevés)
   ```sql
   -- Exemple : Détecter les réponses avec score très bas (< 2.0)
   SELECT * FROM response WHERE quiz_id = ? AND score_numeric < 2.0;
   ```

4. **Visualisation dans le dashboard** : Affiche rapidement un score global par réponse sans calculer à chaque fois

**Comment calculer le score :**

Le score est calculé automatiquement lors de la soumission d'une réponse, en faisant la moyenne des réponses numériques (questions de type `rating`) :

```javascript
// Exemple de calcul du score
function calculateScore(answers, questions) {
  const numericAnswers = answers.filter(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    return question && question.type === 'rating' && answer.valueNumber !== null;
  });

  if (numericAnswers.length === 0) {
    return null; // Pas de score si aucune question numérique
  }

  const sum = numericAnswers.reduce((acc, answer) => acc + answer.valueNumber, 0);
  const average = sum / numericAnswers.length;
  
  return Math.round(average * 100) / 100; // Arrondir à 2 décimales
}
```

**Exemple concret :**
- Question 1 (rating) : 4/5
- Question 2 (rating) : 5/5
- Question 3 (text) : "Très bon cours"
- **Score calculé** : (4 + 5) / 2 = **4.5**

Si le questionnaire ne contient aucune question de type `rating`, le `score_numeric` reste `NULL`.

### 4. Table `student_answer` (existante, à vérifier)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                            student_answer                                           │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  response_id (INT)               │ ID de la réponse                             │
│ PK  question_id (INT)               │ ID de la question                            │
│     value_text (TEXT)               │ Valeur texte de la réponse                   │
│     value_number (DECIMAL)          │ Valeur numérique de la réponse              │
│     value_boolean (BOOLEAN)         │ Valeur booléenne de la réponse               │
│     value_json (JSON)               │ Valeur JSON de la réponse                    │
│     created_at (TIMESTAMP)          │ Date de création                             │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `PRIMARY KEY (response_id, question_id)`
- `INDEX idx_student_answer_question (question_id)`

### 5. Table `quiz_notification` (nouvelle)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                        quiz_notification                                            │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  id (INT)                        │ Identifiant unique                           │
│ FK  quiz_id (INT)                   │ Questionnaire concerné                       │
│ FK  student_id (INT)                │ Étudiant notifié                             │
│     notification_type (ENUM)        │ Type ('initial', 'reminder')                  │
│     notified_at (DATETIME)          │ Date d'envoi de la notification              │
│     email_sent (BOOLEAN)            │ Email envoyé avec succès                      │
│     email_status (ENUM)             │ Statut ('pending', 'sent', 'failed', 'bounced')│
│     provider_message_id (VARCHAR)   │ ID du message du fournisseur                 │
│     responded_after_notification (BOOLEAN)│ A répondu après cette notification    │
│     created_at (TIMESTAMP)          │ Date de création                             │
│     updated_at (TIMESTAMP)          │ Date de modification                         │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `INDEX idx_quiz_notification_quiz (quiz_id, notification_type)`
- `INDEX idx_quiz_notification_student (student_id)`
- `INDEX idx_quiz_notification_status (email_status)`
- `UNIQUE KEY uk_quiz_notification (quiz_id, student_id, notification_type, notified_at)`

### 6. Table `reminder` (modifiée)

```sql
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              reminder                                               │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ PK  id (INT)                        │ Identifiant unique du rappel                 │
│     channel (ENUM)                  │ Canal ('email', 'sms', 'push')               │
│     notes (TEXT)                    │ Notes du rappel                              │
│     scheduled_at (DATETIME)         │ Date programmée d'envoi                      │
│     sent_at (DATETIME)              │ Date d'envoi du rappel                        │
│     status (ENUM)                   │ Statut ('pending', 'sent', 'failed')          │
│     recipient_count (INT)           │ Nombre de destinataires                      │
│     email_subject (VARCHAR(255))    │ Sujet de l'email de relance                  │
│     email_body (TEXT)               │ Corps de l'email de relance                  │
│     created_at (TIMESTAMP)          │ Date de création                             │
│     updated_at (TIMESTAMP)          │ Date de modification                         │
│ FK  quiz_id (INT)                   │ Questionnaire concerné par le rappel         │
│ FK  user_id (INT)                   │ Utilisateur qui a créé le rappel             │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Index :**
- `INDEX idx_reminder_quiz (quiz_id, sent_at)`
- `INDEX idx_reminder_status (status)`
- `INDEX idx_reminder_user (user_id)`

---

## 🛣️ Routes API

### Routes Quiz

#### `GET /api/quizzes`
**Description :** Liste tous les quiz d'une organisation/classe

**Query Parameters :**
- `classId` (INT, optionnel) : Filtrer par classe
- `subjectId` (INT, optionnel) : Filtrer par matière
- `status` (ENUM, optionnel) : Filtrer par statut ('draft', 'active', 'archived')
- `type` (ENUM, optionnel) : Filtrer par type ('during_course', 'after_course')

**Response :**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "type": "during_course",
      "title": "Avis pendant le cours",
      "slug": "avis-pendant-cours-123",
      "status": "active",
      "publicUrl": "https://izzzi.app/feedback/avis-pendant-cours-123",
      "qrCodeUrl": "https://izzzi.app/api/qr-code/avis-pendant-cours-123",
      "requiresEmail": true,
      "emailValidation": "student_list",
      "activatedAt": "2024-01-15T10:00:00Z",
      "expiresAt": "2024-01-20T23:59:59Z",
      "subjectId": 5,
      "classId": 3,
      "stats": {
        "totalStudents": 24,
        "totalResponses": 18,
        "identifiedResponses": 15,
        "anonymousResponses": 3,
        "studentsNotResponded": 9
      }
    }
  ]
}
```

#### `GET /api/quizzes/:id`
**Description :** Détails d'un quiz

**Response :**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "type": "during_course",
    "title": "Avis pendant le cours",
    "slug": "avis-pendant-cours-123",
    "status": "active",
    "publicUrl": "https://izzzi.app/feedback/avis-pendant-cours-123",
    "qrCodeUrl": "https://izzzi.app/api/qr-code/avis-pendant-cours-123",
    "requiresEmail": true,
    "emailValidation": "student_list",
    "activatedAt": "2024-01-15T10:00:00Z",
    "expiresAt": "2024-01-20T23:59:59Z",
    "subjectId": 5,
    "classId": 3,
    "questions": [
      {
        "id": 1,
        "text": "Comment évaluez-vous ce cours ?",
        "type": "rating",
        "options": null,
        "orderIndex": 1,
        "isRequired": true,
        "validationRules": {
          "min": 1,
          "max": 5
        }
      }
    ],
    "stats": {
      "totalStudents": 24,
      "totalResponses": 18,
      "identifiedResponses": 15,
      "anonymousResponses": 3,
      "studentsNotResponded": 9
    }
  }
}
```

#### `POST /api/quizzes`
**Description :** Créer un nouveau quiz

**Body :**
```json
{
  "type": "during_course",
  "title": "Avis pendant le cours",
  "subjectId": 5,
  "classId": 3,
  "requiresEmail": true,
  "emailValidation": "student_list",
  "activatedAt": "2024-01-15T10:00:00Z",
  "expiresAt": "2024-01-20T23:59:59Z",
  "questions": [
    {
      "text": "Comment évaluez-vous ce cours ?",
      "type": "rating",
      "orderIndex": 1,
      "isRequired": true,
      "validationRules": {
        "min": 1,
        "max": 5
      }
    }
  ]
}
```

**Response :**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "slug": "avis-pendant-cours-123",
    "publicUrl": "https://izzzi.app/feedback/avis-pendant-cours-123",
    "qrCodeUrl": "https://izzzi.app/api/qr-code/avis-pendant-cours-123"
  }
}
```

#### `PUT /api/quizzes/:id`
**Description :** Modifier un quiz (uniquement si status='draft')

**Body :** (même structure que POST)

#### `DELETE /api/quizzes/:id`
**Description :** Archiver un quiz (change status à 'archived')

#### `POST /api/quizzes/:id/activate`
**Description :** Activer un quiz

**Response :**
```json
{
  "success": true,
  "data": {
    "activatedAt": "2024-01-15T10:00:00Z"
  }
}
```

#### `POST /api/quizzes/:id/deactivate`
**Description :** Désactiver un quiz

---

### Routes Formulaire Public

#### `GET /api/public/quizzes/:slug`
**Description :** Récupérer un quiz pour affichage public (sans données sensibles)

**Response :**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Avis pendant le cours",
    "requiresEmail": true,
    "emailValidation": "student_list",
    "allowedEmailDomain": null,
    "questions": [
      {
        "id": 1,
        "text": "Comment évaluez-vous ce cours ?",
        "type": "rating",
        "options": null,
        "orderIndex": 1,
        "isRequired": true,
        "validationRules": {
          "min": 1,
          "max": 5
        }
      }
    ]
  }
}
```

#### `POST /api/public/quizzes/:slug/responses`
**Description :** Soumettre une réponse au quiz

**Body :**
```json
{
  "respondentEmail": "etudiant@ecole.fr",
  "language": "fr",
  "answers": [
    {
      "questionId": 1,
      "valueNumber": 4
    },
    {
      "questionId": 2,
      "valueText": "Très bon cours"
    }
  ]
}
```

**Note importante :** 
- Le formulaire ne demande **QUE l'email** de l'étudiant (pas de prénom, ni de nom)
- La table `student` ne contient également **QUE l'email** (pas de prénom, ni de nom)
- L'identification se fait uniquement par email : si l'email correspond à un étudiant de la classe, la réponse est liée à cet étudiant
- Si l'email n'est pas reconnu, la réponse reste anonyme

**Response :**
```json
{
  "success": true,
  "data": {
    "responseId": 123,
    "message": "Votre réponse a été enregistrée avec succès"
  }
}
```

**Validation :**
- Vérifier que le quiz est actif et non expiré
- Vérifier l'email si `requiresEmail=true`
- Valider toutes les réponses selon les règles
- Identifier l'étudiant si l'email correspond

---

### Routes Réponses

#### `GET /api/quizzes/:id/responses`
**Description :** Liste des réponses d'un quiz

**Query Parameters :**
- `page` (INT, défaut: 1)
- `limit` (INT, défaut: 20)
- `includeAnonymous` (BOOLEAN, défaut: false)
- `studentId` (INT, optionnel) : Filtrer par étudiant

**Response :**
```json
{
  "success": true,
  "data": {
    "responses": [
      {
        "id": 123,
        "submittedAt": "2024-01-15T14:30:00Z",
        "respondentEmail": "etudiant@ecole.fr",
        "isAnonymous": false,
        "student": {
          "id": 5,
          "email": "etudiant@ecole.fr"
        },
        "scoreNumeric": 4.5,
        "answers": [
          {
            "questionId": 1,
            "questionText": "Comment évaluez-vous ce cours ?",
            "valueNumber": 4
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 18,
      "totalPages": 1
    }
  }
}
```

**Note :** La table `student` ne contient que l'email. L'objet `student` retourné contient uniquement l'id et l'email de l'étudiant identifié.

#### `GET /api/quizzes/:id/responses/stats`
**Description :** Statistiques des réponses

**Response :**
```json
{
  "success": true,
  "data": {
    "totalStudents": 24,
    "totalResponses": 18,
    "identifiedResponses": 15,
    "anonymousResponses": 3,
    "studentsNotResponded": 9,
    "responseRate": 75.0,
    "averageScore": 4.2,
    "studentsNotRespondedList": [
      {
        "id": 10,
        "email": "marie.martin@ecole.fr"
      }
    ]
  }
}
```

#### `GET /api/quizzes/:id/responses/:responseId`
**Description :** Détails d'une réponse

---

### Routes Relances

#### `GET /api/quizzes/:id/reminders`
**Description :** Liste des relances pour un quiz

**Response :**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "channel": "email",
      "sentAt": "2024-01-16T10:00:00Z",
      "status": "sent",
      "recipientCount": 9,
      "responsesAfterReminder": 3,
      "createdBy": {
        "id": 2,
        "firstname": "Prof",
        "lastname": "Dupont"
      }
    }
  ]
}
```

#### `POST /api/quizzes/:id/reminders`
**Description :** Créer et envoyer une relance

**Body :**
```json
{
  "channel": "email",
  "emailSubject": "Rappel : Merci de répondre au questionnaire",
  "emailBody": "Bonjour,\n\nNous vous rappelons de répondre au questionnaire...",
  "sendTo": "non_responded" // ou "all"
}
```

**Response :**
```json
{
  "success": true,
  "data": {
    "reminderId": 1,
    "recipientCount": 9,
    "sentAt": "2024-01-16T10:00:00Z"
  }
}
```

**Logique :**
1. Récupérer la liste des étudiants qui n'ont pas répondu
2. Créer une entrée dans `reminder`
3. Pour chaque étudiant :
   - Créer une entrée dans `quiz_notification` (type='reminder')
   - Envoyer l'email
   - Mettre à jour `email_sent` et `email_status`
4. Mettre à jour `reminder` avec le nombre de destinataires

#### `GET /api/quizzes/:id/reminders/:reminderId`
**Description :** Détails d'une relance

**Response :**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "channel": "email",
    "sentAt": "2024-01-16T10:00:00Z",
    "status": "sent",
    "recipientCount": 9,
    "emailSubject": "Rappel : Merci de répondre au questionnaire",
    "emailBody": "Bonjour,\n\n...",
    "notifications": [
      {
        "id": 1,
        "student": {
          "id": 10,
          "email": "marie.martin@ecole.fr"
        },
        "emailStatus": "sent",
        "respondedAfterNotification": true
      }
    ]
  }
}
```

---

## ⚙️ Fonctionnalités

### 1. Création et Configuration de Quiz

#### Fonctionnalités :
- ✅ Créer un quiz avec questions prédéfinies
- ✅ Configurer le type (pendant/après cours)
- ✅ Configurer la validation email (obligatoire, domaine, liste étudiants)
- ✅ Générer un slug unique
- ✅ Générer une URL publique unique
- ✅ Générer un QR code (même URL que public_url)
- ✅ Définir les dates d'activation/expiration

#### Validations :
- Le quiz doit être lié à une matière et une classe
- Les questions doivent avoir un `order_index` unique
- Les règles de validation doivent être cohérentes avec le type de question

### 2. Soumission de Réponses

#### Fonctionnalités :
- ✅ Formulaire public accessible via URL ou QR code
- ✅ **Demande uniquement l'email** de l'étudiant (pas de prénom, ni de nom)
- ✅ Validation des réponses côté client et serveur
- ✅ Identification automatique de l'étudiant par email
- ✅ Support des réponses anonymes (si email non reconnu)
- ✅ Calcul automatique du score (si applicable)

#### Validations :
- Vérifier que le quiz est actif et non expiré
- Valider l'email selon les règles configurées :
  - `none` : aucune validation
  - `domain` : vérifier le domaine autorisé
  - `student_list` : vérifier que l'email correspond à un étudiant de la classe
- Valider chaque réponse selon les règles de la question :
  - `rating` : valeur entre min et max
  - `multiple_choice` : valeur dans les options
  - `text` : longueur min/max si définie
- Vérifier les questions obligatoires

#### Identification de l'étudiant :
```sql
-- Après insertion de la réponse
UPDATE response r
INNER JOIN student s ON s.email = r.respondent_email
INNER JOIN enrollment e ON e.student_id = s.id
INNER JOIN quiz q ON q.id = r.quiz_id
WHERE r.id = ?
  AND e.class_id = q.subject_has_class_class_id
  AND s.is_active = true
  AND e.status = 'active'
SET 
    r.student_id = s.id,
    r.is_anonymous = false;
```

### 3. Visualisation des Réponses

#### Fonctionnalités :
- ✅ Liste des réponses avec pagination
- ✅ Filtrage par étudiant, anonyme/identifié
- ✅ Statistiques globales
- ✅ Export des réponses (CSV, Excel)
- ✅ Visualisation des réponses individuelles

#### Limitations selon l'abonnement :
- Plan Izzzi (gratuit) : Limite de visibilité (5 réponses max après essai)
- Plan Super Izzzi : Toutes les réponses visibles

### 4. Gestion des Relances

#### Fonctionnalités :
- ✅ Identifier les étudiants qui n'ont pas répondu
- ✅ Créer une relance avec email personnalisé
- ✅ Envoyer les emails aux non-répondeurs
- ✅ Suivre l'historique des relances
- ✅ Mesurer l'efficacité (réponses après relance)

#### Workflow :
1. Récupérer la liste des étudiants de la classe
2. Filtrer ceux qui n'ont pas de réponse liée
3. Créer une entrée `reminder`
4. Pour chaque étudiant :
   - Créer `quiz_notification` (type='reminder')
   - Envoyer l'email avec le lien public du quiz
   - Mettre à jour le statut
5. Mettre à jour `reminder` avec le nombre de destinataires

#### Template Email :
```
Sujet : [Personnalisable]

Bonjour,

Nous vous rappelons de répondre au questionnaire "{quiz_title}" 
pour la matière "{subject_name}".

Lien : {quiz_public_url}

Merci pour votre participation.

Cordialement,
L'équipe Izzzi
```

**Note :** La table `student` ne contient que l'email, donc les emails de relance ne peuvent pas être personnalisés avec un prénom/nom. L'email est envoyé à l'adresse de l'étudiant avec un message générique.

### 5. Statistiques et Rapports

#### Fonctionnalités :
- ✅ Taux de réponse (répondu / total)
- ✅ Réponses identifiées vs anonymes
- ✅ Score moyen
- ✅ Liste des non-répondeurs
- ✅ Efficacité des relances

---

## 🔄 Workflows

### Workflow 1 : Création d'un Quiz

```
1. Responsable pédagogique sélectionne un formulaire prédéfini
2. Système crée un quiz avec :
   - Slug unique généré
   - URL publique : https://izzzi.app/feedback/{slug}
   - QR code généré (même URL)
   - Questions du formulaire prédéfini
3. Quiz créé avec status='draft'
4. Responsable peut modifier les questions si nécessaire
5. Responsable active le quiz → status='active'
6. QR code et lien disponibles pour partage
```

### Workflow 2 : Soumission d'une Réponse

```
1. Étudiant accède au formulaire via :
   - QR code scanné
   - Lien partagé
   - Email de relance

2. Formulaire affiche les questions

3. Étudiant remplit le formulaire :
   - Si requires_email=true : **saisit uniquement son email** (pas de prénom, ni de nom)
   - Répond aux questions

4. Validation côté client :
   - Vérifie les champs obligatoires
   - Valide les formats (email, rating min/max...)

5. Soumission :
   - POST /api/public/quizzes/:slug/responses
   - Validation serveur
   - **Calcul du score_numeric** : Moyenne des réponses numériques (type='rating')
   - Insertion dans `response` (avec score_numeric calculé)
   - Insertion des `student_answer`
   - Tentative d'identification par email :
     * Si email correspond à un étudiant de la classe :
       → Lier response.student_id
       → is_anonymous = false
     * Sinon :
       → student_id = NULL
       → is_anonymous = true

6. Réponse de succès affichée
```

### Workflow 3 : Relance des Étudiants

```
1. Responsable pédagogique clique sur "Relancer les étudiants"

2. Système identifie les non-répondeurs :
   - Récupère tous les étudiants de la classe (via enrollment)
   - Filtre ceux qui n'ont pas de response avec student_id correspondant

3. Création de la relance :
   - POST /api/quizzes/:id/reminders
   - Création de l'entrée `reminder`

4. Pour chaque étudiant non-répondu :
   - Création de `quiz_notification` (type='reminder')
   - Génération de l'email personnalisé
   - Envoi de l'email avec le lien public du quiz
   - Mise à jour de `email_sent` et `email_status`

5. Mise à jour de `reminder` :
   - recipient_count = nombre d'emails envoyés
   - sent_at = NOW()
   - status = 'sent'

6. Affichage du résultat au responsable
```

### Workflow 4 : Suivi des Réponses après Relance

```
1. Lorsqu'un étudiant répond après avoir reçu une relance :
   - La réponse est créée normalement
   - Si l'étudiant est identifié (student_id non NULL)

2. Mise à jour de `quiz_notification` :
   - Recherche de la dernière notification (type='reminder') pour cet étudiant
   - Mise à jour de `responded_after_notification = true`

3. Statistiques mises à jour :
   - Calcul du nombre de réponses après relance
   - Affichage dans l'historique des relances
```

---

## 📊 Requêtes SQL Utiles

### Obtenir les étudiants qui n'ont pas répondu

```sql
SELECT 
    s.id,
    s.email,
    e.class_id
FROM student s
INNER JOIN enrollment e ON e.student_id = s.id
INNER JOIN quiz q ON q.subject_has_class_class_id = e.class_id
LEFT JOIN response r ON r.quiz_id = q.id AND r.student_id = s.id
WHERE q.id = ?
  AND r.id IS NULL  -- Pas de réponse
  AND s.is_active = true
  AND e.status = 'active'
ORDER BY s.email;
```

### Obtenir les statistiques de réponse

```sql
SELECT 
    q.id as quiz_id,
    COUNT(DISTINCT e.student_id) as total_students,
    COUNT(DISTINCT r.id) as total_responses,
    COUNT(DISTINCT CASE WHEN r.student_id IS NOT NULL THEN r.id END) as identified_responses,
    COUNT(DISTINCT CASE WHEN r.student_id IS NULL THEN r.id END) as anonymous_responses,
    COUNT(DISTINCT e.student_id) - COUNT(DISTINCT CASE WHEN r.student_id IS NOT NULL THEN r.id END) as students_not_responded,
    ROUND(
        (COUNT(DISTINCT CASE WHEN r.student_id IS NOT NULL THEN r.id END) * 100.0) / 
        NULLIF(COUNT(DISTINCT e.student_id), 0), 
        2
    ) as response_rate,
    ROUND(AVG(r.score_numeric), 2) as average_score,
    MIN(r.score_numeric) as min_score,
    MAX(r.score_numeric) as max_score
FROM quiz q
INNER JOIN subject_has_class shc ON shc.subject_id = q.subject_has_class_subject_id 
                                 AND shc.class_id = q.subject_has_class_class_id
INNER JOIN enrollment e ON e.class_id = shc.class_id AND e.status = 'active'
LEFT JOIN response r ON r.quiz_id = q.id
WHERE q.id = ?
GROUP BY q.id;
```

### Calculer le score moyen d'un quiz

```sql
-- Score moyen global
SELECT 
    quiz_id,
    ROUND(AVG(score_numeric), 2) as average_score,
    COUNT(*) as total_responses_with_score
FROM response
WHERE quiz_id = ?
  AND score_numeric IS NOT NULL
GROUP BY quiz_id;

-- Score moyen par type de réponse (identifiée vs anonyme)
SELECT 
    quiz_id,
    is_anonymous,
    ROUND(AVG(score_numeric), 2) as average_score,
    COUNT(*) as count
FROM response
WHERE quiz_id = ?
  AND score_numeric IS NOT NULL
GROUP BY quiz_id, is_anonymous;
```

### Identifier un étudiant par email après soumission

```sql
-- À exécuter après insertion d'une réponse
UPDATE response r
INNER JOIN student s ON s.email = r.respondent_email
INNER JOIN enrollment e ON e.student_id = s.id
INNER JOIN quiz q ON q.id = r.quiz_id
WHERE r.id = ?
  AND e.class_id = q.subject_has_class_class_id
  AND s.is_active = true
  AND e.status = 'active'
SET 
    r.student_id = s.id,
    r.is_anonymous = false;
```

### Obtenir l'historique des relances

```sql
SELECT 
    r.id as reminder_id,
    r.sent_at,
    r.recipient_count,
    COUNT(qn.id) as notifications_sent,
    COUNT(CASE WHEN qn.email_status = 'sent' THEN 1 END) as emails_sent_successfully,
    COUNT(CASE WHEN qn.responded_after_notification = true THEN 1 END) as responses_after_reminder,
    ROUND(
        (COUNT(CASE WHEN qn.responded_after_notification = true THEN 1 END) * 100.0) / 
        NULLIF(COUNT(qn.id), 0), 
        2
    ) as reminder_effectiveness_rate
FROM reminder r
LEFT JOIN quiz_notification qn ON qn.quiz_id = r.quiz_id 
                                AND qn.notification_type = 'reminder'
                                AND qn.notified_at >= r.sent_at
WHERE r.quiz_id = ?
GROUP BY r.id, r.sent_at, r.recipient_count
ORDER BY r.sent_at DESC;
```

### Obtenir les réponses d'un quiz avec pagination

```sql
SELECT 
    r.id,
    r.submitted_at,
    r.respondent_email,
    r.is_anonymous,
    r.score_numeric,
    s.id as student_id,
    s.email as student_email
FROM response r
LEFT JOIN student s ON s.id = r.student_id
WHERE r.quiz_id = ?
  AND (? = true OR r.is_anonymous = false)  -- includeAnonymous param
ORDER BY r.submitted_at DESC
LIMIT ? OFFSET ?;
```

### Obtenir les réponses avec leurs réponses détaillées

```sql
SELECT 
    r.id as response_id,
    r.submitted_at,
    r.respondent_email,
    r.is_anonymous,
    q.id as question_id,
    q.text as question_text,
    q.type as question_type,
    sa.value_text,
    sa.value_number,
    sa.value_boolean,
    sa.value_json
FROM response r
INNER JOIN student_answer sa ON sa.response_id = r.id
INNER JOIN question q ON q.id = sa.question_id
WHERE r.quiz_id = ?
ORDER BY r.submitted_at DESC, q.order_index;
```

### Vérifier si un email est valide pour un quiz

```sql
-- Pour email_validation = 'student_list'
SELECT 
    s.id,
    s.email
FROM student s
INNER JOIN enrollment e ON e.student_id = s.id
INNER JOIN quiz q ON q.id = ?
WHERE s.email = ?
  AND e.class_id = q.subject_has_class_class_id
  AND s.is_active = true
  AND e.status = 'active'
LIMIT 1;

-- Pour email_validation = 'domain'
SELECT 
    CASE 
        WHEN ? LIKE CONCAT('%@', q.allowed_email_domain) THEN true
        ELSE false
    END as is_valid
FROM quiz q
WHERE q.id = ?;
```

---

## 🔒 Sécurité et Validations

### Validations à implémenter

1. **Création de Quiz :**
   - Vérifier les permissions (responsable pédagogique)
   - Valider que la matière et la classe existent
   - Vérifier que l'utilisateur a accès à cette classe

2. **Soumission de Réponse :**
   - Vérifier que le quiz est actif et non expiré
   - Valider l'email selon les règles configurées
   - Valider toutes les réponses
   - Limiter le nombre de soumissions par IP (rate limiting)

3. **Relances :**
   - Vérifier les permissions
   - Limiter la fréquence des relances (ex: max 1 par jour)
   - Valider le contenu de l'email

4. **Consultation des Réponses :**
   - Vérifier les permissions
   - Respecter les limites d'abonnement
   - Masquer les données sensibles si nécessaire

---

## 📝 Notes d'Implémentation

### Génération de Slug

```javascript
function generateSlug(title, quizId) {
  const base = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  
  return `${base}-${quizId}`;
}
```

### Génération de QR Code

```javascript
// Utiliser une bibliothèque comme qrcode
import QRCode from 'qrcode';

async function generateQRCode(publicUrl) {
  const qrCodeDataUrl = await QRCode.toDataURL(publicUrl, {
    width: 300,
    margin: 2
  });
  return qrCodeDataUrl;
}
```

### Validation Email

```javascript
function validateEmail(email, quiz) {
  if (!quiz.requiresEmail) {
    return { valid: true };
  }

  switch (quiz.emailValidation) {
    case 'none':
      return { valid: true };
    
    case 'domain':
      const domain = quiz.allowedEmailDomain;
      if (!email.endsWith(`@${domain}`)) {
        return { 
          valid: false, 
          error: `L'email doit être du domaine @${domain}` 
        };
      }
      return { valid: true };
    
    case 'student_list':
      // Vérifier en base de données
      return checkStudentEmail(email, quiz.classId);
    
    default:
      return { valid: false, error: 'Validation non supportée' };
  }
}
```

### Calcul du Score Numérique

```javascript
/**
 * Calcule le score numérique d'une réponse en faisant la moyenne
 * des réponses aux questions de type 'rating'
 * 
 * @param {Array} answers - Les réponses de l'étudiant
 * @param {Array} questions - Les questions du quiz
 * @returns {number|null} - Le score calculé ou null si aucune question numérique
 */
function calculateScore(answers, questions) {
  // Filtrer les réponses numériques (type rating)
  const numericAnswers = answers
    .map(answer => {
      const question = questions.find(q => q.id === answer.questionId);
      if (!question || question.type !== 'rating') {
        return null;
      }
      return answer.valueNumber;
    })
    .filter(value => value !== null && !isNaN(value));

  // Si aucune réponse numérique, retourner null
  if (numericAnswers.length === 0) {
    return null;
  }

  // Calculer la moyenne
  const sum = numericAnswers.reduce((acc, value) => acc + value, 0);
  const average = sum / numericAnswers.length;
  
  // Arrondir à 2 décimales
  return Math.round(average * 100) / 100;
}

// Exemple d'utilisation lors de la soumission
async function submitResponse(quizId, answers, respondentEmail) {
  // Récupérer les questions du quiz
  const questions = await getQuizQuestions(quizId);
  
  // Calculer le score
  const scoreNumeric = calculateScore(answers, questions);
  
  // Insérer la réponse avec le score
  const response = await db.response.create({
    quiz_id: quizId,
    respondent_email: respondentEmail,
    score_numeric: scoreNumeric,
    submitted_at: new Date(),
    // ... autres champs
  });
  
  // Insérer les réponses détaillées
  for (const answer of answers) {
    await db.student_answer.create({
      response_id: response.id,
      question_id: answer.questionId,
      value_number: answer.valueNumber,
      value_text: answer.valueText,
      // ... autres champs selon le type
    });
  }
  
  return response;
}
```

---

## ✅ Checklist d'Implémentation

### Backend
- [ ] Créer/modifier les tables de base de données
- [ ] Implémenter les routes API Quiz
- [ ] Implémenter les routes API Réponses
- [ ] Implémenter les routes API Relances
- [ ] Implémenter la validation des réponses
- [ ] Implémenter l'identification des étudiants
- [ ] Implémenter l'envoi d'emails
- [ ] Implémenter la génération de QR codes
- [ ] Implémenter les statistiques

### Frontend
- [ ] Page de création/modification de quiz
- [ ] Page de visualisation des réponses
- [ ] Page publique de soumission de formulaire
- [ ] Composant de relance
- [ ] Affichage des statistiques
- [ ] Export des réponses

### Tests
- [ ] Tests unitaires des validations
- [ ] Tests d'intégration des routes
- [ ] Tests de l'identification des étudiants
- [ ] Tests de l'envoi d'emails
- [ ] Tests de performance

---

*Document créé le : 2024-01-XX*
*Version : 1.0*

