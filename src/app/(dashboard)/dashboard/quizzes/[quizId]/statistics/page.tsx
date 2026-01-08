"use client";

import { useParams, useRouter } from "next/navigation";
import { Suspense, useMemo, useState, useEffect } from "react";
import { Download, MoveUpLeft, Laptop, School, Users, ChevronDown } from "lucide-react";
import { Button, Spinner } from "@/components/ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useQuizStatistics, useQuizLink } from "@/hooks/quiz";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { QuizService } from "@/services/quiz.service";
import toast from "react-hot-toast";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = {
  primary: "#F26103",
  primaryLight: "#F69D04",
  secondary: "#FFE552",
  gray: "#EAEAE9",
};

function StatisticsContent() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.quizId as string;
  const { currentOrganizationId } = useCurrentOrganization();

  const { data: statistics, isLoading, error } = useQuizStatistics(
    quizId,
    currentOrganizationId || null
  );

  const { data: quizLinkData } = useQuizLink(quizId);
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleDownloadQR = async () => {
    try {
      if (!currentOrganizationId) {
        toast.error("Organization context required");
        return;
      }
      await QuizService.downloadQuizQRCode(quizId, currentOrganizationId);
      toast.success("QR code téléchargé !");
    } catch (error) {
      console.error("Error downloading QR code:", error);
      toast.error("Erreur lors du téléchargement du QR code");
    }
  };

  const handleCopyLink = async () => {
    if (!quizLinkData?.publicUrl) return;
    try {
      await navigator.clipboard.writeText(quizLinkData.publicUrl);
      toast.success("Lien copié dans le presse-papier !");
    } catch (error) {
      console.error("Error copying link:", error);
      toast.error("Erreur lors de la copie du lien");
    }
  };

  const handleExportStatistics = async (format: "csv" | "xlsx") => {
    try {
      if (!currentOrganizationId) {
        toast.error("Organization context required");
        return;
      }
      await QuizService.exportQuizStatistics(quizId, currentOrganizationId, format);
      toast.success(`Retours exportés en ${format.toUpperCase()} avec succès !`);
    } catch (error) {
      console.error("Error exporting statistics:", error);
      toast.error("Erreur lors de l'export des retours");
    }
  };
  
  type DateFilterOption = {
    dateKey: string;
    formatted: string;
  };

  const availableDates = useMemo(() => {
    if (!statistics?.temporalEvolution) return [];
    return statistics.temporalEvolution
      .map((point: TemporalPoint) => ({
        dateKey: point.date,
        formatted: new Date(point.date).toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
        }),
      }))
      .sort((a: DateFilterOption, b: DateFilterOption) => 
        new Date(a.dateKey).getTime() - new Date(b.dateKey).getTime()
      );
  }, [statistics]);

  const handleBack = () => {
    router.back();
  };

  type QuestionStats = {
    questionId: string;
    questionText: string;
    questionType: "stars" | "radio" | "checkbox" | "textarea";
    orderIndex: number;
    category: "global" | "course" | "instructor";
    starsAverage?: number;
    starsDistribution?: Record<number, number>;
    optionsDistribution?: Record<string, number>;
    textResponses?: string[];
    totalResponses: number;
  };

  type TemporalPoint = {
    date: string;
    count: number;
    averageStars?: number;
  };

  const temporalData = useMemo(() => {
    if (!statistics?.temporalEvolution) return [];
    return statistics.temporalEvolution.map((point: TemporalPoint) => ({
      date: new Date(point.date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      count: point.count,
      averageStars: point.averageStars || 0,
    }));
  }, [statistics]);

  const globalQuestions = useMemo(() => {
    return statistics?.questions.filter((q: QuestionStats) => q.category === "global") || [];
  }, [statistics]);

  const courseQuestions = useMemo(() => {
    return statistics?.questions.filter((q: QuestionStats) => q.category === "course") || [];
  }, [statistics]);

  const instructorQuestions = useMemo(() => {
    return statistics?.questions.filter((q: QuestionStats) => q.category === "instructor") || [];
  }, [statistics]);

  const globalStarsQuestion = globalQuestions.find((q: QuestionStats) => q.questionType === "stars");

  const getStarsChartData = (question: QuestionStats) => {
    if (!question.starsDistribution) return [];
    return Object.entries(question.starsDistribution)
      .map(([star, count]) => ({
        star: Number(star),
        value: count as number,
      }))
      .sort((a, b) => a.star - b.star);
  };

  const getPieChartData = (question: QuestionStats) => {
    if (!question.optionsDistribution) return [];
    const data = Object.entries(question.optionsDistribution).map(([label, count]) => ({
      name: label,
      value: count as number,
    }));
    
    const colorOrder = [COLORS.secondary, COLORS.primaryLight, COLORS.primary];
    return data.map((item, index) => ({
      ...item,
      color: colorOrder[index % colorOrder.length],
    }));
  };

  const getTextResponses = (question: QuestionStats): string[] => {
    return question.textResponses || [];
  };

  if (isLoading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement des statistiques..." />
          </div>
        </div>
      </div>
    );
  }

  if (error || !statistics) {
    return (
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <p className="text-destructive mb-4">
                Erreur lors du chargement des statistiques
              </p>
              <Button onClick={handleBack} variant="outline">
                <MoveUpLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="px-4 sm:px-6 lg:px-[50px]">
        <div className="mb-4 sm:mb-6">
          <Button onClick={handleBack} variant="ghost" size="sm" className="gap-2 sm:gap-3">
            <div className="rounded-full border border-input-normal p-2 bg-white">
            <MoveUpLeft className="w-4 h-4 text-content" />
            </div>
            <span className="underline text-sm sm:text-base">Retour</span>
          </Button>
        </div>

        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-[30px] mb-4 sm:mb-5">
            <h1 className="font-title text-[24px] sm:text-[28px] lg:text-[32px] text-content">
              Retour des étudiants
            </h1>
            {statistics.subject && (
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 border border-input-normal rounded-[8px] px-3 sm:px-5 py-2 sm:py-[14px]">
                <div className="flex items-center gap-[5px]">
                  <Laptop className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  <span className="text-[10px] sm:text-xs font-bold font-content text-content">
                    {statistics.subject.name}
                  </span>
                </div>
                <div className="w-0 h-[15px] border-l border-input-normal" />
                <div className="flex items-center gap-[5px]">
                  <School className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  <span className="text-[10px] sm:text-xs font-bold font-content text-content">
                    {statistics.subject.organization.name}
                  </span>
                </div>
                <div className="w-0 h-[15px] border-l border-input-normal" />
                <div className="flex items-center gap-[5px]">
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-content" />
                  <span className="text-[10px] sm:text-xs font-bold font-content text-content">
                    {statistics.subject.class.name}
                  </span>
                </div>
              </div>
            )}
          </div>
          <p className="text-sm sm:text-base font-content text-content">
            {statistics.totalResponses} réponse{statistics.totalResponses > 1 ? "s" : ""}
          </p>
        </div>

        <div className="mb-6 flex justify-start">
          <SubscriptionAlertBanner context="statistics" />
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div className="flex-1">
            {temporalData.length > 0 && (
              <div className="mb-8 sm:mb-10">
                <h2 className="font-title text-base sm:text-[18px] text-content mb-4 sm:mb-6">
                  Récap&apos; temporel
                </h2>
                
                <div className="flex flex-col md:flex-row gap-4 md:gap-[19px]">
                  {globalStarsQuestion && (
                    <div className="flex-1 bg-white border border-input-normal rounded-[8px] p-4 sm:p-5">
                      <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-3 sm:mb-4">
                        Globalement, vous avez trouvé ce cours...
                      </h3>
                      <div className="w-full" style={{ height: isMobile ? '200px' : '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={temporalData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" vertical={false} />
                            <XAxis 
                              dataKey="date" 
                              tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <YAxis 
                              domain={[0, 5]} 
                              tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip />
                            <Line
                              type="monotone"
                              dataKey="averageStars"
                              stroke={COLORS.primary}
                              strokeWidth={2}
                              dot={{ fill: COLORS.primary, r: isMobile ? 3 : 4 }}
                              activeDot={{ r: isMobile ? 5 : 6 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  <div className="flex-1 bg-white border border-input-normal rounded-[8px] p-4 sm:p-5">
                    <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-3 sm:mb-4">
                      Évolution de la satisfaction moyenne
                    </h3>
                    <div className="w-full" style={{ height: isMobile ? '200px' : '250px' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={temporalData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" vertical={false} />
                          <XAxis 
                            dataKey="date" 
                            tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis 
                            domain={[0, "dataMax"]}
                            tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="count"
                            stroke={COLORS.primary}
                            strokeWidth={2}
                            dot={{ fill: COLORS.primary, r: isMobile ? 3 : 4 }}
                            activeDot={{ r: isMobile ? 5 : 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Date Filters */}
            {availableDates.length > 0 && (
              <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {availableDates.map((dateInfo: DateFilterOption) => (
                  <button
                    key={dateInfo.dateKey}
                    onClick={() => setSelectedDateFilter(dateInfo.dateKey)}
                    className={`px-4 sm:px-6 md:px-[40px] py-2 rounded-[8px] border text-sm sm:text-base font-content whitespace-nowrap flex-shrink-0 ${
                      selectedDateFilter === dateInfo.dateKey
                        ? "bg-content text-background border-content"
                        : "bg-background text-content border-input-normal"
                    }`}
                  >
                    {dateInfo.formatted}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedDateFilter("all")}
                  className={`px-4 sm:px-6 md:px-[40px] py-2 rounded-[8px] border text-sm sm:text-base font-content whitespace-nowrap flex-shrink-0 ${
                    selectedDateFilter === "all"
                      ? "bg-content text-background border-content"
                      : "bg-background text-content border-input-normal"
                  }`}
                >
                  Tout voir
                </button>
              </div>
            )}

            {courseQuestions.length > 0 && (
              <div className="mb-8 sm:mb-10">
                <h2 className="font-title text-base sm:text-[18px] text-content mb-4 sm:mb-6">
                  Le cours
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {courseQuestions.map((question: QuestionStats) => {
                    if (question.questionType === "stars") {
                      const chartData = getStarsChartData(question);
                      if (chartData.length === 0) return null;

                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
                            <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content">
                              {question.questionText}
                            </h3>
                            {question.starsAverage !== undefined && (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-primary-light" />
                                <span className="text-[9px] sm:text-[10px] font-content text-content">Note globale</span>
                              </div>
                            )}
                          </div>
                          <div className="w-full" style={{ height: isMobile ? '200px' : '260px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" horizontal={true} vertical={false} />
                                <XAxis 
                                  dataKey="star" 
                                  tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <YAxis 
                                  tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <Tooltip />
                                <Bar dataKey="value" fill={COLORS.primaryLight} radius={[8, 8, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      );
                    } else if (question.questionType === "radio" || question.questionType === "checkbox") {
                      const chartData = getPieChartData(question);
                      if (chartData.length === 0) return null;

                      const outerRadius = isMobile ? 70 : 100;
                      const innerRadius = isMobile ? 45 : 65;

                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5">
                          <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-3 sm:mb-4">
                            {question.questionText}
                          </h3>
                          <div className="flex items-center justify-center">
                            <div className="w-full" style={{ height: isMobile ? '180px' : '250px' }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={(props: { name?: string; percent?: number }) => `${((props.percent || 0) * 100).toFixed(0)}%`}
                                    outerRadius={outerRadius}
                                    innerRadius={innerRadius}
                                    dataKey="value"
                                  >
                                    {chartData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                  </Pie>
                                  <Tooltip />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                          {/* Legend */}
                          <div className="flex flex-col gap-3 sm:gap-5 mt-3 sm:mt-4">
                            {chartData.map((entry, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded" style={{ backgroundColor: entry.color }} />
                                <span className="text-[9px] sm:text-[10px] font-content text-content">{entry.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    } else if (question.questionType === "textarea") {
                      const textResponses = getTextResponses(question);
                      if (textResponses.length === 0) return null;

                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5 md:col-span-2">
                          <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-4 sm:mb-[30px]">
                            {question.questionText}
                          </h3>
                          <div className="flex flex-col gap-3 sm:gap-5">
                            {textResponses.map((text, index) => (
                              <p key={index} className="text-[10px] sm:text-xs font-content text-content">
                                {text}
                              </p>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            )}

            {instructorQuestions.length > 0 && (
              <div className="mb-8 sm:mb-10">
                <h2 className="font-title text-base sm:text-[18px] text-content mb-4 sm:mb-6">
                  L&apos;intervenant
                </h2>
                
                <div className="flex flex-col md:flex-row flex-wrap gap-4 sm:gap-5">
                  {instructorQuestions.map((question: QuestionStats) => {
                    if (question.questionType === "stars") {
                      const chartData = getStarsChartData(question);
                      if (chartData.length === 0) return null;

                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5 w-full md:flex-1 md:min-w-[400px]">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
                            <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content">
                              {question.questionText}
                            </h3>
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-primary-light" />
                              <span className="text-[9px] sm:text-[10px] font-content text-content">Clarté</span>
                            </div>
                          </div>
                          <div className="w-full" style={{ height: isMobile ? '200px' : '260px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" horizontal={true} vertical={false} />
                                <XAxis 
                                  dataKey="star" 
                                  tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <YAxis 
                                  tick={{ fontSize: isMobile ? 10 : 12, fill: "#2f2e2c" }}
                                  axisLine={false}
                                  tickLine={false}
                                />
                                <Tooltip />
                                <Bar dataKey="value" fill={COLORS.primaryLight} radius={[8, 8, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      );
                    } else if (question.questionType === "radio" || question.questionType === "checkbox") {
                      const chartData = getPieChartData(question);
                      if (chartData.length === 0) return null;

                      const outerRadiusInstructor = isMobile ? 70 : 100;
                      const innerRadiusInstructor = isMobile ? 45 : 65;

                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5 w-full md:w-[395px]">
                          <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-3 sm:mb-4">
                            {question.questionText}
                          </h3>
                          <div className="flex items-center justify-center">
                            <div className="w-full" style={{ height: isMobile ? '180px' : '250px' }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={(props: { name?: string; percent?: number }) => `${((props.percent || 0) * 100).toFixed(0)}%`}
                                    outerRadius={outerRadiusInstructor}
                                    innerRadius={innerRadiusInstructor}
                                    dataKey="value"
                                  >
                                    {chartData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                  </Pie>
                                  <Tooltip />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                          {/* Legend */}
                          <div className="flex flex-col gap-3 sm:gap-5 mt-3 sm:mt-4">
                            {chartData.map((entry, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded" style={{ backgroundColor: entry.color }} />
                                <span className="text-[9px] sm:text-[10px] font-content text-content">{entry.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    } else if (question.questionType === "textarea") {
                      const textResponses = getTextResponses(question);
                      if (textResponses.length === 0) return null;
                      
                      return (
                        <div key={question.questionId} className="bg-white border border-input-normal rounded-[8px] p-4 sm:p-5 w-full md:w-[596px]">
                          <h3 className="font-title text-xs sm:text-sm lg:text-[14px] text-content mb-4 sm:mb-[30px]">
                            {question.questionText}
                          </h3>
                          <div className="flex flex-col gap-3 sm:gap-5">
                            {textResponses.map((text, index) => (
                              <p key={index} className="text-[10px] sm:text-xs font-content text-content">
                                {text}
                              </p>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="w-full lg:w-[393px]">
            <div className="bg-white border border-input-normal rounded-[8px] p-6 sm:p-8 flex flex-col gap-6 sm:gap-10">
              {/* Partage Section */}
              <div className="flex flex-col gap-4 sm:gap-6">
                <h3 className="font-title text-base sm:text-[18px] text-content">
                  Partage
                </h3>
                <p className="text-[10px] sm:text-xs font-content text-content whitespace-pre-wrap">
                  Partage ce lien aux étudiants pour obtenir plus de réponses ou télécharge le QR code.
                </p>
                <button 
                  onClick={handleCopyLink}
                  className="bg-gris-2 border border-input-normal rounded-[8px] px-3 sm:px-4 py-4 sm:py-6 cursor-pointer hover:bg-gris-10 transition-colors"
                  title={quizLinkData?.publicUrl || "Chargement..."}
                >
                  <p className="text-xs sm:text-sm font-bold text-content text-center truncate break-all">
                    {quizLinkData?.publicUrl || "Chargement..."}
                  </p>
                </button>
                <button 
                  onClick={handleDownloadQR}
                  className="flex items-center gap-2 sm:gap-[10px] text-sm sm:text-base font-content text-content underline w-fit"
                >
                  Télécharger le QR code
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <h3 className="font-title text-base sm:text-[18px] text-content">
                  Export
                </h3>
                <p className="text-[10px] sm:text-xs font-content text-content">
                  Exporte les retours dans le format de ton choix (.CSV, .xlsx).
                </p>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm sm:text-base px-4 sm:px-[26px] py-2 sm:py-5 h-auto w-full flex items-center gap-4 sm:gap-[29px] justify-center"
                    >
                      Exporter les retours
                      <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[200px]">
                    <DropdownMenuItem
                      onClick={() => handleExportStatistics("csv")}
                      className="cursor-pointer"
                    >
                      Exporter en CSV (.csv)
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleExportStatistics("xlsx")}
                      className="cursor-pointer"
                    >
                      Exporter en Excel (.xlsx)
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuizStatisticsPage() {
  return (
    <Suspense fallback={
      <div className="bg-background min-h-screen">
        <div className="px-4 sm:px-[50px] py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner message="Chargement..." />
          </div>
        </div>
      </div>
    }>
      <StatisticsContent />
    </Suspense>
  );
}

