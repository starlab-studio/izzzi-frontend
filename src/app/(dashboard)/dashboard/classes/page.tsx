"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/ui/searchbar";
import { Info, ArrowUpRight, Plus, Pencil } from "lucide-react";
import { mockClasses } from "@/data/classData";
import { Class } from "@/types/class";

interface ClassCardProps {
  name: string;
  description?: string;
  student_count?: number;
}

function ClassCard({ name, description, student_count }: ClassCardProps) {
  return (
    <article>
      <Card className="h-full bg-white">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start justify-between mb-4 md:mb-6">
            <div className="space-y-1 flex-1 min-w-0">
              <h3 className="font-title text-base md:text-[18px] text-content">{name}</h3>
              <p className="text-[11px] md:text-[12px] font-content text-content">
                {description || "Description de la classe"}
              </p>
              <p className="text-[10px] font-semibold font-content text-content">
                {student_count || 0} étudiant{(student_count || 0) > 1 ? "s" : ""}
              </p>
            </div>
            
            <button 
              type="button"
              aria-label={`Voir les détails de la classe ${name}`}
              className="flex items-center gap-2 md:gap-3 flex-shrink-0 ml-2"
            >
              <span className="hidden sm:inline text-xs md:text-sm font-content text-content">Voir la classe</span>
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-secondary-dark flex items-center justify-center" aria-hidden="true">
                <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-content" />
              </div>
            </button>
          </div>
          
          <div className="flex items-center justify-between text-xs md:text-sm">
            <button 
              type="button"
              aria-label={`Modifier la classe ${name}`}
              className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm font-content text-content underline"
            >
              <Pencil className="w-3 h-3 md:w-4 md:h-4" aria-hidden="true" />
              Modifier
            </button>
            <button 
              type="button"
              aria-label={`Archiver la classe ${name}`}
              className="text-xs md:text-sm font-content text-content underline"
            >
              Archiver
            </button>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}

export default function ClassesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [classes] = useState<Class[]>(mockClasses);
    // TODO: Implémenter le chargement des données depuis l'API
    const filteredClasses = classes.filter((cls) =>
        cls.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const activeClasses = filteredClasses;
    const activeClassesCount = activeClasses.length;
    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto pt-28 md:pt-32 pb-6 space-y-6 px-4 md:px-0">
                {activeClassesCount > 0 ? (
                <div className="space-y-6">
                <Card className="w-full max-w-[680px] bg-primary-light/20 border border-primary-light">
                    <CardContent className="p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start md:items-center gap-3">
                            <Info className="w-5 h-5 md:w-6 md:h-6 text-primary-light flex-shrink-0 mt-0.5 md:mt-0" />
                            <div className="flex flex-col leading-none">
                                <p className="text-xs md:text-[12px] font-bold text-primary-light">
                                    Période d&apos;essai en cours :
                                </p>
                                <p className="text-xs md:text-[12px] font-bold text-primary-light">
                                    tout est illimité jusqu&apos;au 18 septembre 2025.
                                </p>
                            </div>
                        </div>
                        
                        <Link href="/subscription" className="flex items-center gap-2 self-start md:self-auto">
                            <p className="text-sm md:text-base font-regular text-primary-light">
                                Je passe au plan Super Izzzi
                            </p>
                         <ArrowUpRight className="w-4 h-4 md:w-4 md:h-4 text-primary-light" />
                        </Link>
                    </CardContent>
                </Card>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 flex-1">
                            <div className="space-y-0.5">
                                <h2 className="font-title text-base md:text-lg text-content">
                                    {activeClassesCount} classe{activeClassesCount > 1 ? "s" : ""} disponible{activeClassesCount > 1 ? "s" : ""}
                                </h2>
                                <p className="text-sm font-content text-content">
                                    Vous pouvez ajouter jusqu&apos;à 5 classes.
                                </p>
                            </div>

                            <div className="w-full md:w-[300px] lg:w-[362px]">
                                <SearchBar 
                                    placeholder="Rechercher une classe"
                                    value={searchTerm}
                                    onChange={setSearchTerm}
                                    containerClassName="border border-input-normal bg-white rounded-md"
                                />
                            </div>
                        </div>
                        
                        <Button 
                            asChild
                            className="h-12 md:h-[56px] bg-secondary-dark text-sm md:text-base text-content hover:bg-secondary-dark/90 flex-shrink-0 self-start lg:self-auto w-full md:w-auto"
                        >
                            <Link href="/dashboard/classes/create-class">
                                Ajouter une classe
                                <Plus className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>

                <section aria-label="Liste des classes">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {activeClasses.map((cls) => (
                            <ClassCard 
                                key={cls.id}
                                name={cls.className}
                                description={cls.description}
                                student_count={cls.studentCount}
                            />
                        ))}
                    </div>
                </section>

                <Link href="#" className="inline-flex items-center gap-2 text-[16px] font-content text-content hover:underline">
                    Voir les classes archivées
                    <ArrowUpRight className="w-4 h-4" />
                </Link>
                </div>
                ) : (
                <section aria-label="État vide" className="bg-white relative rounded-lg border flex items-center justify-center min-h-[500px] lg:h-screen">
                    <div className="absolute top-8 right-8 lg:top-1/3 lg:right-1/4 hidden lg:block">
                        <p className="font-fantasy text-[22px] text-content transform -rotate-12">
                            Vous allez voir,
                            <br />
                            c&apos;est izzzi!
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center px-4 space-y-4 lg:space-y-6">
                        <div className="lg:hidden">
                            <p className="font-fantasy text-sm md:text-lg text-content transform -rotate-12">
                                Vous allez voir,
                                <br />
                                c&apos;est izzzi!
                            </p>
                        </div>
                        <h2 className="font-title text-2xl md:text-[32px] text-content mb-6 md:mb-8">
                            Pour commencer,
                            <br />
                            créez une classe
                        </h2>
                        <Button 
                            asChild
                            className="h-12 md:h-[56px] bg-secondary-dark text-sm md:text-base text-content hover:bg-secondary-dark/90"
                        >
                            <Link href="/dashboard/classes/create-class">
                                Je crée une classe
                                <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
                            </Link>
                        </Button>
                    </div>
                </section>
                )}
            </main>
        </div>
    );
}