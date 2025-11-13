"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { mockClassDetails } from "@/data/classData";
import { ClassDetails } from "@/types/class";
import { Button } from "@/components/ui/button";
import { Plus, Users, BookOpen, ChevronRight } from "lucide-react";

export default function ClassesPage() {
  const router = useRouter();
  const [classes, setClasses] = useState<ClassDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    const loadClasses = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300));
        const classList = Object.values(mockClassDetails);
        setClasses(classList);
      } catch (error) {
        console.error("Error loading classes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadClasses();
  }, []);

  const handleCreateClass = () => {
    // TODO: Implement class creation
    console.log("Create new class");
  };

  const handleClassClick = (classId: string) => {
    router.push(`/dashboard/classes/${classId}`);
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen">
        <main className="container py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <p className="text-sm text-muted-foreground font-content">
              Chargement des classes...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <main className="container py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl lg:text-3xl font-title text-content">
              Mes classes
            </h1>
            <p className="text-sm text-muted-foreground font-content mt-1">
              Gérez vos classes et suivez les retours de vos étudiants
            </p>
          </div>
          <Button
            onClick={handleCreateClass}
            className="flex items-center gap-2 w-full sm:w-auto bg-primary-dark hover:bg-primary-dark/90"
          >
            <Plus className="w-4 h-4" />
            Créer une classe
          </Button>
        </div>

        {/* Classes List */}
        {classes.length === 0 ? (
          <div className="bg-white rounded-lg border border-input-normal p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="mb-4">
                <Users className="w-12 h-12 mx-auto text-muted-foreground" />
              </div>
              <h2 className="text-xl font-title text-content mb-2">
                Aucune classe pour le moment
              </h2>
              <p className="text-sm text-muted-foreground font-content mb-6">
                Créez votre première classe pour commencer à recevoir des
                retours de vos étudiants.
              </p>
              <Button onClick={handleCreateClass} className="flex items-center gap-2 bg-primary-dark hover:bg-primary-dark/90">
                <Plus className="w-4 h-4" />
                Créer ma première classe
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.map((classItem) => (
              <div
                key={classItem.id}
                onClick={() => handleClassClick(classItem.id)}
                className="bg-white rounded-lg border border-input-normal p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-title text-content group-hover:text-primary-dark transition-colors">
                      {classItem.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          classItem.plan === "super-izzzi"
                            ? "bg-primary-light/20 text-primary-dark"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {classItem.plan === "super-izzzi" ? "🙌 Super Izzzi" : "👌🏻 Izzzi"}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary-dark group-hover:translate-x-1 transition-all" />
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-content/70 font-content border-t border-input-normal pt-3">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    <span>{classItem.studentsCount} étudiants</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>{classItem.subjects.length} matières</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
