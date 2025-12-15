const ApiRoutes = {
  // Auth
  ADMIN_SIGNUP: "/auth/signup",
  CONTACT_SUCCESS: "/contact/success",
  ADMIN_SIGNIN: "/auth/signin",
  EMAIL_VERIFICATION: "/auth/confirm-email",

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
  FEEDBACK_ALERTS: (subjectId: string) =>
    `/feedback/subjects/${subjectId}/alerts`,
  FEEDBACK_ALERT_COMMENT: (subjectId: string, alertId: string) =>
    `/feedback/subjects/${subjectId}/alerts/${alertId}/comment`,
  FEEDBACK_ALERT_SEND_MESSAGE: (subjectId: string, alertId: string) =>
    `/feedback/subjects/${subjectId}/alerts/${alertId}/send-message`,
  FEEDBACK_ALERT_MARK_PROCESSED: (subjectId: string, alertId: string) =>
    `/feedback/subjects/${subjectId}/alerts/${alertId}/mark-processed`,

  // Notifications
  NOTIFICATIONS: "/notifications",
  NOTIFICATION_MARK_READ: (notificationId: string) =>
    `/notifications/${notificationId}/mark-read`,
  NOTIFICATIONS_MARK_ALL_READ: "/notifications/mark-all-read",

  // Dashboard
  DASHBOARD_FEEDBACK: "/dashboard/feedback",
  DASHBOARD_TRIAL_INFO: "/dashboard/trial-info",
};

export default ApiRoutes;
