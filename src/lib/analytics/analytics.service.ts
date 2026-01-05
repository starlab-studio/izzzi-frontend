import posthog from "posthog-js";

type UserRole = "admin" | "learning_manager" | "super_admin";

interface IdentifyParams {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId?: string;
  subscriptionPlan?: string;
  createdAt: Date;
}

interface OrganizationParams {
  id: string;
  name: string;
  plan: "free" | "starter" | "premium" | "enterprise" | string;
  classCount: number;
  studentCount: number;
  teacherCount: number;
  createdAt: Date;
}

export const analytics = {
  // ─────────────────────────────────────────────────────────
  // Identification
  // ─────────────────────────────────────────────────────────
  identify(params: IdentifyParams) {
    try {
      posthog.identify(params.userId, {
        email: params.email,
        name: params.name,
        role: params.role,
        organization_id: params.organizationId,
        subscription_plan: params.subscriptionPlan,
        created_at: params.createdAt.toISOString(),
      });
    } catch (error) {
      console.error("PostHog identify error:", error);
    }
  },

  setOrganization(org: OrganizationParams) {
    try {
      posthog.group("organization", org.id, {
        name: org.name,
        plan: org.plan,
        class_count: org.classCount,
        student_count: org.studentCount,
        teacher_count: org.teacherCount,
        created_at: org.createdAt.toISOString(),
      });
    } catch (error) {
      console.error("PostHog setOrganization error:", error);
    }
  },

  reset() {
    try {
      posthog.reset();
    } catch (error) {
      console.error("PostHog reset error:", error);
    }
  },

  // ─────────────────────────────────────────────────────────
  // Authentification
  // ─────────────────────────────────────────────────────────
  auth: {
    signUpStarted(method: "email" | "google") {
      try {
        posthog.capture("signup_started", { method });
      } catch (error) {
        console.error("PostHog signUpStarted error:", error);
      }
    },
    signUpCompleted(method: "email" | "google", role: UserRole) {
      try {
        posthog.capture("signup_completed", { method, role });
      } catch (error) {
        console.error("PostHog signUpCompleted error:", error);
      }
    },
    loginCompleted(method: "email" | "google") {
      try {
        posthog.capture("login_completed", { method });
      } catch (error) {
        console.error("PostHog loginCompleted error:", error);
      }
    },
    loginFailed(method: "email" | "google", reason: string) {
      try {
        posthog.capture("login_failed", { method, reason });
      } catch (error) {
        console.error("PostHog loginFailed error:", error);
      }
    },
    passwordResetRequested() {
      try {
        posthog.capture("password_reset_requested");
      } catch (error) {
        console.error("PostHog passwordResetRequested error:", error);
      }
    },
    accountLinked(provider: "google") {
      try {
        posthog.capture("account_linked", { provider });
      } catch (error) {
        console.error("PostHog accountLinked error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Onboarding
  // ─────────────────────────────────────────────────────────
  onboarding: {
    stepCompleted(step: number, stepName: string) {
      try {
        posthog.capture("onboarding_step_completed", {
          step,
          step_name: stepName,
        });
      } catch (error) {
        console.error("PostHog onboarding stepCompleted error:", error);
      }
    },
    completed(totalTimeSeconds: number) {
      try {
        posthog.capture("onboarding_completed", {
          total_time_seconds: totalTimeSeconds,
        });
      } catch (error) {
        console.error("PostHog onboarding completed error:", error);
      }
    },
    skipped(atStep: number) {
      try {
        posthog.capture("onboarding_skipped", { at_step: atStep });
      } catch (error) {
        console.error("PostHog onboarding skipped error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Organisation & Classes
  // ─────────────────────────────────────────────────────────
  organization: {
    created(orgId: string, name: string) {
      try {
        posthog.capture("organization_created", { org_id: orgId, name });
      } catch (error) {
        console.error("PostHog organization created error:", error);
      }
    },
    memberInvited(role: UserRole) {
      try {
        posthog.capture("member_invited", { role });
      } catch (error) {
        console.error("PostHog memberInvited error:", error);
      }
    },
    memberJoined(role: UserRole, inviteMethod: "email" | "link") {
      try {
        posthog.capture("member_joined", { role, invite_method: inviteMethod });
      } catch (error) {
        console.error("PostHog memberJoined error:", error);
      }
    },
    classCreated(classId: string, studentCount: number) {
      try {
        posthog.capture("class_created", {
          class_id: classId,
          student_count: studentCount,
        });
      } catch (error) {
        console.error("PostHog classCreated error:", error);
      }
    },
    classArchived(classId: string) {
      try {
        posthog.capture("class_archived", { class_id: classId });
      } catch (error) {
        console.error("PostHog classArchived error:", error);
      }
    },
    studentAdded(classId: string, method: "manual" | "csv_import" | "invite") {
      try {
        posthog.capture("student_added", { class_id: classId, method });
      } catch (error) {
        console.error("PostHog studentAdded error:", error);
      }
    },
    bulkStudentsImported(count: number) {
      try {
        posthog.capture("bulk_students_imported", { count });
      } catch (error) {
        console.error("PostHog bulkStudentsImported error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Contenu pédagogique
  // ─────────────────────────────────────────────────────────
  content: {
    courseViewed(params: {
      courseId: string;
      courseName: string;
      subject: string;
      level: string;
    }) {
      try {
        posthog.capture("course_viewed", {
          course_id: params.courseId,
          course_name: params.courseName,
          subject: params.subject,
          level: params.level,
        });
      } catch (error) {
        console.error("PostHog courseViewed error:", error);
      }
    },
    lessonStarted(params: {
      lessonId: string;
      lessonName: string;
      courseId: string;
      orderInCourse: number;
    }) {
      try {
        posthog.capture("lesson_started", {
          lesson_id: params.lessonId,
          lesson_name: params.lessonName,
          course_id: params.courseId,
          order_in_course: params.orderInCourse,
        });
      } catch (error) {
        console.error("PostHog lessonStarted error:", error);
      }
    },
    lessonCompleted(params: {
      lessonId: string;
      courseId: string;
      timeSpentSeconds: number;
      completionRate: number;
    }) {
      try {
        posthog.capture("lesson_completed", {
          lesson_id: params.lessonId,
          course_id: params.courseId,
          time_spent_seconds: params.timeSpentSeconds,
          completion_rate: params.completionRate,
        });
      } catch (error) {
        console.error("PostHog lessonCompleted error:", error);
      }
    },
    resourceDownloaded(params: {
      resourceId: string;
      resourceType: "pdf" | "video" | "audio" | "document";
      lessonId?: string;
    }) {
      try {
        posthog.capture("resource_downloaded", {
          resource_id: params.resourceId,
          resource_type: params.resourceType,
          lesson_id: params.lessonId,
        });
      } catch (error) {
        console.error("PostHog resourceDownloaded error:", error);
      }
    },
    videoWatched(params: {
      videoId: string;
      lessonId: string;
      watchedPercent: number;
      totalDurationSeconds: number;
    }) {
      try {
        posthog.capture("video_watched", {
          video_id: params.videoId,
          lesson_id: params.lessonId,
          watched_percent: params.watchedPercent,
          total_duration_seconds: params.totalDurationSeconds,
        });
      } catch (error) {
        console.error("PostHog videoWatched error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Exercices & Quiz
  // ─────────────────────────────────────────────────────────
  exercise: {
    started(params: {
      exerciseId: string;
      exerciseType: "quiz" | "assignment" | "practice";
      lessonId?: string;
      questionCount: number;
    }) {
      try {
        posthog.capture("exercise_started", {
          exercise_id: params.exerciseId,
          exercise_type: params.exerciseType,
          lesson_id: params.lessonId,
          question_count: params.questionCount,
        });
      } catch (error) {
        console.error("PostHog exercise started error:", error);
      }
    },
    questionAnswered(params: {
      exerciseId: string;
      questionId: string;
      isCorrect: boolean;
      timeSpentSeconds: number;
      attemptNumber: number;
    }) {
      try {
        posthog.capture("question_answered", {
          exercise_id: params.exerciseId,
          question_id: params.questionId,
          is_correct: params.isCorrect,
          time_spent_seconds: params.timeSpentSeconds,
          attempt_number: params.attemptNumber,
        });
      } catch (error) {
        console.error("PostHog questionAnswered error:", error);
      }
    },
    completed(params: {
      exerciseId: string;
      score: number;
      maxScore: number;
      timeSpentSeconds: number;
      attemptNumber: number;
      passedThreshold: boolean;
    }) {
      try {
        posthog.capture("exercise_completed", {
          exercise_id: params.exerciseId,
          score: params.score,
          max_score: params.maxScore,
          score_percent: Math.round((params.score / params.maxScore) * 100),
          time_spent_seconds: params.timeSpentSeconds,
          attempt_number: params.attemptNumber,
          passed_threshold: params.passedThreshold,
        });
      } catch (error) {
        console.error("PostHog exercise completed error:", error);
      }
    },
    abandoned(params: {
      exerciseId: string;
      progressPercent: number;
      timeSpentSeconds: number;
    }) {
      try {
        posthog.capture("exercise_abandoned", {
          exercise_id: params.exerciseId,
          progress_percent: params.progressPercent,
          time_spent_seconds: params.timeSpentSeconds,
        });
      } catch (error) {
        console.error("PostHog exercise abandoned error:", error);
      }
    },
    hintRequested(exerciseId: string, questionId: string) {
      try {
        posthog.capture("hint_requested", {
          exercise_id: exerciseId,
          question_id: questionId,
        });
      } catch (error) {
        console.error("PostHog hintRequested error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // IA & Analyse
  // ─────────────────────────────────────────────────────────
  ai: {
    analysisRequested(params: {
      analysisType:
        | "student_performance"
        | "class_overview"
        | "learning_gaps"
        | "recommendations";
      targetId: string;
      targetType: "student" | "class" | "course";
    }) {
      try {
        posthog.capture("ai_analysis_requested", {
          analysis_type: params.analysisType,
          target_id: params.targetId,
          target_type: params.targetType,
        });
      } catch (error) {
        console.error("PostHog ai analysisRequested error:", error);
      }
    },
    analysisCompleted(params: {
      analysisType: string;
      processingTimeMs: number;
      resultCount?: number;
    }) {
      try {
        posthog.capture("ai_analysis_completed", {
          analysis_type: params.analysisType,
          processing_time_ms: params.processingTimeMs,
          result_count: params.resultCount,
        });
      } catch (error) {
        console.error("PostHog ai analysisCompleted error:", error);
      }
    },
    analysisFailed(params: { analysisType: string; errorType: string }) {
      try {
        posthog.capture("ai_analysis_failed", {
          analysis_type: params.analysisType,
          error_type: params.errorType,
        });
      } catch (error) {
        console.error("PostHog ai analysisFailed error:", error);
      }
    },
    recommendationViewed(recommendationId: string, recommendationType: string) {
      try {
        posthog.capture("ai_recommendation_viewed", {
          recommendation_id: recommendationId,
          recommendation_type: recommendationType,
        });
      } catch (error) {
        console.error("PostHog ai recommendationViewed error:", error);
      }
    },
    recommendationActioned(
      recommendationId: string,
      action: "accepted" | "dismissed"
    ) {
      try {
        posthog.capture("ai_recommendation_actioned", {
          recommendation_id: recommendationId,
          action,
        });
      } catch (error) {
        console.error("PostHog ai recommendationActioned error:", error);
      }
    },
    chatMessageSent(params: {
      sessionId: string;
      messageLength: number;
      context: "lesson_help" | "exercise_help" | "general";
    }) {
      try {
        posthog.capture("ai_chat_message_sent", {
          session_id: params.sessionId,
          message_length: params.messageLength,
          context: params.context,
        });
      } catch (error) {
        console.error("PostHog ai chatMessageSent error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Rapports & Suivi
  // ─────────────────────────────────────────────────────────
  reports: {
    generated(params: {
      reportType:
        | "student_progress"
        | "class_summary"
        | "attendance"
        | "grades";
      format: "pdf" | "csv" | "excel";
      periodDays: number;
    }) {
      try {
        posthog.capture("report_generated", {
          report_type: params.reportType,
          format: params.format,
          period_days: params.periodDays,
        });
      } catch (error) {
        console.error("PostHog reports generated error:", error);
      }
    },
    shared(reportId: string, shareMethod: "email" | "link" | "download") {
      try {
        posthog.capture("report_shared", {
          report_id: reportId,
          share_method: shareMethod,
        });
      } catch (error) {
        console.error("PostHog reports shared error:", error);
      }
    },
    dashboardViewed(dashboardType: "teacher" | "admin" | "student" | "parent") {
      try {
        posthog.capture("dashboard_viewed", { dashboard_type: dashboardType });
      } catch (error) {
        console.error("PostHog reports dashboardViewed error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Subscription & Billing
  // ─────────────────────────────────────────────────────────
  billing: {
    pricingViewed() {
      try {
        posthog.capture("pricing_viewed");
      } catch (error) {
        console.error("PostHog billing pricingViewed error:", error);
      }
    },
    planSelected(plan: string, classCount: number, monthlyPrice: number) {
      try {
        posthog.capture("plan_selected", {
          plan,
          class_count: classCount,
          monthly_price: monthlyPrice,
        });
      } catch (error) {
        console.error("PostHog billing planSelected error:", error);
      }
    },
    checkoutStarted(params: {
      plan: string;
      billingPeriod: "monthly" | "yearly";
      totalAmount: number;
    }) {
      try {
        posthog.capture("checkout_started", {
          plan: params.plan,
          billing_period: params.billingPeriod,
          total_amount: params.totalAmount,
        });
      } catch (error) {
        console.error("PostHog billing checkoutStarted error:", error);
      }
    },
    checkoutCompleted(params: {
      plan: string;
      billingPeriod: "monthly" | "yearly";
      totalAmount: number;
      paymentMethod: string;
    }) {
      try {
        posthog.capture("checkout_completed", {
          plan: params.plan,
          billing_period: params.billingPeriod,
          total_amount: params.totalAmount,
          payment_method: params.paymentMethod,
        });
      } catch (error) {
        console.error("PostHog billing checkoutCompleted error:", error);
      }
    },
    checkoutAbandoned(params: {
      plan: string;
      step: "plan_selection" | "payment_info" | "confirmation";
    }) {
      try {
        posthog.capture("checkout_abandoned", {
          plan: params.plan,
          abandoned_at_step: params.step,
        });
      } catch (error) {
        console.error("PostHog billing checkoutAbandoned error:", error);
      }
    },
    trialStarted(plan: string, trialDays: number) {
      try {
        posthog.capture("trial_started", { plan, trial_days: trialDays });
      } catch (error) {
        console.error("PostHog billing trialStarted error:", error);
      }
    },
    trialEnding(plan: string, daysRemaining: number) {
      try {
        posthog.capture("trial_ending", {
          plan,
          days_remaining: daysRemaining,
        });
      } catch (error) {
        console.error("PostHog billing trialEnding error:", error);
      }
    },
    subscriptionUpgraded(fromPlan: string, toPlan: string) {
      try {
        posthog.capture("subscription_upgraded", {
          from_plan: fromPlan,
          to_plan: toPlan,
        });
      } catch (error) {
        console.error("PostHog billing subscriptionUpgraded error:", error);
      }
    },
    subscriptionDowngraded(fromPlan: string, toPlan: string, reason?: string) {
      try {
        posthog.capture("subscription_downgraded", {
          from_plan: fromPlan,
          to_plan: toPlan,
          reason,
        });
      } catch (error) {
        console.error("PostHog billing subscriptionDowngraded error:", error);
      }
    },
    subscriptionCancelled(plan: string, reason?: string, feedback?: string) {
      try {
        posthog.capture("subscription_cancelled", {
          plan,
          reason,
          feedback,
        });
      } catch (error) {
        console.error("PostHog billing subscriptionCancelled error:", error);
      }
    },
    classQuantityChanged(oldCount: number, newCount: number) {
      try {
        posthog.capture("class_quantity_changed", {
          old_count: oldCount,
          new_count: newCount,
          change: newCount - oldCount,
        });
      } catch (error) {
        console.error("PostHog billing classQuantityChanged error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Engagement & Rétention
  // ─────────────────────────────────────────────────────────
  engagement: {
    sessionStarted() {
      try {
        posthog.capture("session_started", {
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        console.error("PostHog engagement sessionStarted error:", error);
      }
    },
    featureUsed(featureName: string, metadata?: Record<string, unknown>) {
      try {
        posthog.capture("feature_used", {
          feature_name: featureName,
          ...metadata,
        });
      } catch (error) {
        console.error("PostHog engagement featureUsed error:", error);
      }
    },
    helpRequested(context: string, method: "chat" | "docs" | "support_ticket") {
      try {
        posthog.capture("help_requested", { context, method });
      } catch (error) {
        console.error("PostHog engagement helpRequested error:", error);
      }
    },
    feedbackSubmitted(params: {
      type: "bug" | "feature_request" | "general";
      rating?: number;
      context?: string;
    }) {
      try {
        posthog.capture("feedback_submitted", {
          feedback_type: params.type,
          rating: params.rating,
          context: params.context,
        });
      } catch (error) {
        console.error("PostHog engagement feedbackSubmitted error:", error);
      }
    },
    notificationReceived(notificationType: string) {
      try {
        posthog.capture("notification_received", {
          notification_type: notificationType,
        });
      } catch (error) {
        console.error("PostHog engagement notificationReceived error:", error);
      }
    },
    notificationClicked(notificationType: string) {
      try {
        posthog.capture("notification_clicked", {
          notification_type: notificationType,
        });
      } catch (error) {
        console.error("PostHog engagement notificationClicked error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Erreurs & Performance
  // ─────────────────────────────────────────────────────────
  errors: {
    occurred(params: {
      errorType: string;
      errorMessage: string;
      context: string;
      severity: "low" | "medium" | "high" | "critical";
    }) {
      try {
        posthog.capture("error_occurred", {
          error_type: params.errorType,
          error_message: params.errorMessage,
          context: params.context,
          severity: params.severity,
        });
      } catch (error) {
        console.error("PostHog errors occurred error:", error);
      }
    },
    apiError(params: {
      endpoint: string;
      statusCode: number;
      errorMessage: string;
    }) {
      try {
        posthog.capture("api_error", {
          endpoint: params.endpoint,
          status_code: params.statusCode,
          error_message: params.errorMessage,
        });
      } catch (error) {
        console.error("PostHog errors apiError error:", error);
      }
    },
  },

  // ─────────────────────────────────────────────────────────
  // Feature Flags
  // ─────────────────────────────────────────────────────────
  isFeatureEnabled(flag: string): boolean {
    try {
      return posthog.isFeatureEnabled(flag) ?? false;
    } catch (error) {
      console.error("PostHog isFeatureEnabled error:", error);
      return false;
    }
  },

  getFeatureFlag(flag: string): string | boolean | undefined {
    try {
      return posthog.getFeatureFlag(flag);
    } catch (error) {
      console.error("PostHog getFeatureFlag error:", error);
      return undefined;
    }
  },
};
