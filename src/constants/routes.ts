const ApiRoutes = {
  // Auth
  ADMIN_SIGNUP: "/auth/signup",
  LEARNING_MANAGER_SIGNUP: "/auth/signup-from-invitation",
  CONTACT_SUCCESS: "/contact/success",
  ADMIN_SIGNIN: "/auth/signin",
  LOGOUT: "/auth/logout",
  EMAIL_VERIFICATION: "/auth/confirm-email",
  RESEND_EMAIL_VERIFICATION: "/auth/resend-verification",
  FORGOT_PASSWORD: "/auth/password/forgot",
  RESET_PASSWORD: "/auth/password/reset",
  CHANGE_PASSWORD: "/auth/password/change",
  GOOGLE_AUTHORIZE: "/auth/google/authorize",
  GOOGLE_COMPLETE_REGISTRATION: "/auth/google/complete-registration",
  INVITATION_VALIDATE: "/organizations/invitations/validate",
  INVITATION_SEND: (organizationId: string) =>
    `/organizations/${organizationId}/invitations`,
  INVITATION_ACCEPT: "/invitations/accept",

  // Profile
  PROFILE: "/profile",
  PROFILE_UPDATE: "/profile",
  PROFILE_PASSWORD: "/profile/password",
  PROFILE_DELETE: "/profile",

  // Organizations
  ORGANIZATION_CLASSES: (organizationId: string) =>
    `/organizations/${organizationId}/classes`,
  ORGANIZATION_CLASS_BY_ID: (organizationId: string, classId: string) =>
    `/organizations/${organizationId}/classes/${classId}`,
  ORGANIZATION_CLASS_ARCHIVE: (organizationId: string, classId: string) =>
    `/organizations/${organizationId}/classes/${classId}/archive`,

  // Classes (legacy - à migrer vers ORGANIZATION_*)
  CLASSES: "/classes",
  CLASS_BY_ID: (id: string) => `/classes/${id}`,
  CLASS_ARCHIVE: (id: string) => `/classes/${id}/archive`,
  CLASS_EXPORT: (id: string) => `/classes/${id}/export`,

  // Subjects
  SUBJECTS: "/subjects",
  SUBJECT_BY_ID: (id: string) => `/subjects/${id}`,
  SUBJECT_BY_CLASS: (classId: string) => `/classes/${classId}/subjects`,
  SUBJECT_FORM_TYPE: (id: string) => `/subjects/${id}/form-type`,
  SUBJECT_FORM_TYPES: "/subjects/form-types",

  // Feedback
  FEEDBACK_SUBJECTS: "/feedback/subjects",
  FEEDBACK_SUBJECT_BY_ID: (subjectId: string) =>
    `/feedback/subjects/${subjectId}`,
  FEEDBACK_BY_SUBJECT: (subjectId: string, momentId: string) =>
    `/feedback/subjects/${subjectId}/moments/${momentId}`,
  FEEDBACK_SEND_REMINDER: (subjectId: string, momentId: string) =>
    `/feedback/subjects/${subjectId}/moments/${momentId}/remind`,
  FEEDBACK_SEND_REMINDER_BY_SUBJECT: (subjectId: string) =>
    `/feedback/subjects/${subjectId}/remind`,
  FEEDBACK_QR_CODE: (subjectId: string, momentId: string) =>
    `/feedback/subjects/${subjectId}/moments/${momentId}/qr-code`,
  FEEDBACK_FORM_LINK: (subjectId: string, momentId: string) =>
    `/feedback/subjects/${subjectId}/moments/${momentId}/form-link`,
  FEEDBACK_SUMMARY: (subjectId: string) =>
    `/feedback/subjects/${subjectId}/summary`,
  FEEDBACK_GENERATE_SUMMARY: (subjectId: string) =>
    `/feedback/subjects/${subjectId}/summary/generate`,
  FEEDBACK_ALERTS: (subjectId: string) =>
    `/feedback/subjects/${subjectId}/alerts`,
  FEEDBACK_ALERT_COMMENT: (
    organizationId: string,
    subjectId: string,
    alertId: string
  ) =>
    `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/comment`,
  FEEDBACK_ALERT_COMMENTS: (
    organizationId: string,
    subjectId: string,
    alertId: string
  ) =>
    `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/comments`,
  FEEDBACK_ALERT_SEND_MESSAGE: (
    organizationId: string,
    subjectId: string,
    alertId: string
  ) =>
    `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/send-message`,
  FEEDBACK_ALERT_MARK_PROCESSED: (
    organizationId: string,
    subjectId: string,
    alertId: string
  ) =>
    `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/mark-processed`,

  // Notifications
  NOTIFICATIONS: "/notifications",
  NOTIFICATION_MARK_READ: (notificationId: string) =>
    `/notifications/${notificationId}/mark-read`,
  NOTIFICATIONS_MARK_ALL_READ: "/notifications/mark-all-read",

  // Dashboard
  DASHBOARD_FEEDBACK: "/dashboard/feedback",
  DASHBOARD_TRIAL_INFO: "/dashboard/trial-info",

  // Quiz Templates
  QUIZ_TEMPLATE_PAIRS: (organizationId: string) =>
    `/organizations/${organizationId}/quiz-templates/pairs`,
  QUIZ_TEMPLATE_BY_ID: (organizationId: string, id: string) =>
    `/organizations/${organizationId}/quiz-templates/${id}`,
  QUIZ_TEMPLATE_CREATE: (organizationId: string) =>
    `/organizations/${organizationId}/quiz-templates`,

  // Subscription
  PRICING_PLANS: "/subscription/pricing-plans",
  PRICING_TIERS: (planId: string) => `/subscription/pricing-tiers/${planId}`,
  SUBSCRIPTION_CURRENT: (organizationId: string) =>
    `/subscription/${organizationId}/current`,
  SUBSCRIPTION_CALCULATE_PRICE: "/subscription/calculate-price",
  SUBSCRIPTION_CREATE: (organizationId: string) =>
    `/subscription/${organizationId}`,
  SUBSCRIPTION_UPDATE_QUANTITY: (
    organizationId: string,
    subscriptionId: string
  ) => `/subscription/${organizationId}/${subscriptionId}/quantity`,
  SUBSCRIPTION_CANCEL: (organizationId: string, subscriptionId: string) =>
    `/subscription/${organizationId}/${subscriptionId}/cancel`,

  // Quiz
  QUIZ_BY_SLUG: (slug: string) => `/quizzes/slug/${slug}`,
  QUIZ_BY_ACCESS_TOKEN: (accessToken: string) =>
    `/public/quizzes/${accessToken}`,
  QUIZ_BY_SUBJECT: (subjectId: number, classId: number) =>
    `/quizzes/subject/${subjectId}/class/${classId}`,
  QUIZ_ASSIGN_TO_SUBJECT: (subjectId: string) =>
    `/subjects/${subjectId}/quizzes/assign`,
  QUIZ_REASSIGN_TO_SUBJECT: (subjectId: string) =>
    `/subjects/${subjectId}/quizzes/reassign`,
  QUIZ_BY_SUBJECT_NEW: (subjectId: string) => `/subjects/${subjectId}/quizzes`,
  QUIZ_BY_ID: (quizId: string) => `/quizzes/${quizId}`,
  QUIZ_LINK: (quizId: string) => `/quizzes/${quizId}/link`,
  QUIZ_QRCODE: (quizId: string) => `/quizzes/${quizId}/qrcode`,
  QUIZ_SEND: (quizId: string) => `/quizzes/${quizId}/send`,
  QUIZ_REMIND: (quizId: string) => `/quizzes/${quizId}/remind`,
  QUIZ_CREATE: "/quizzes",
  QUIZ_UPDATE: (quizId: number) => `/quizzes/${quizId}`,
  QUIZ_DELETE: (quizId: number) => `/quizzes/${quizId}`,
  QUIZ_SUBMIT: (quizId: string | number) => `/quizzes/${quizId}/submit`,
  QUIZ_RESPONSE_STATUS: (quizId: string | number) =>
    `/quizzes/${quizId}/response-status`,

  // FAQ
  FAQ_TAB: (id: string) => `/faq/tab/${id}`,
};

export default ApiRoutes;
