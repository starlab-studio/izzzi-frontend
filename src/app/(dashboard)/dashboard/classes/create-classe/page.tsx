"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MoveUpRight } from "lucide-react";

export default function CreateClassPage() {
  const [formData, setFormData] = useState({
    className: "",
    studentCount: "",
    studentEmails: "",
    description: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "studentCount" ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Données du formulaire:", formData);
    console.log("Classe créée avec succès !");
  };

  return (
    <main className="pt-8 md:pt-12">
      <section className="py-0">
        <div className="mx-auto px-4 text-center">
          <div className="flex md:flex-row flex-col md:justify-end md:items-start md:gap-2 gap-1 mb-4 ml-auto mr-auto max-w-fit md:translate-x-20">
            <span className="transform md:-rotate-12 font-fantasy text-[22px] text-content/80 md:-mt-6 order-1 md:order-2">
              C&apos;est partiiii !
            </span>
            <div className="w-8 h-8 rounded-full bg-white border border-input-normal flex items-center justify-center order-2 md:order-1 mx-auto md:mx-0">
              <span className="text-sm font-medium text-content">1/2</span>
            </div>
          </div>
          <h1 className="font-title text-2xl md:text-3xl lg:text-[32px] leading-tight text-content mb-6">
            Informations<br />
            de la classe
          </h1>
        </div>
      </section>
      <section className="py-0">
        <div className="mx-auto px-4 max-w-[342px]">
          <div className="bg-white rounded-lg p-4 md:p-5 lg:p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 lg:space-y-6">
              <fieldset className="space-y-2">
                <Label htmlFor="className" className="text-content font-content">
                  Nom de la classe
                </Label>
                <Input
                  id="className"
                  name="className"
                  type="text"
                  value={formData.className}
                  onChange={handleInputChange}
                  placeholder="Entrez le nom de la classe"
                  className="h-[49px]"
                  required
                />
              </fieldset>

              <fieldset className="space-y-2">
                <Label htmlFor="studentCount" className="text-content font-content">
                  Nombre d&apos;étudiants
                </Label>
                <Input
                  id="studentCount"
                  name="studentCount"
                  type="number"
                  value={formData.studentCount}
                  onChange={handleInputChange}
                  placeholder="Entrez le nombre d'étudiants"
                  className="h-[49px]"
                  min="1"
                  required
                />
              </fieldset>

              <fieldset className="space-y-2">
                <Label htmlFor="studentEmails" className="text-content font-content">
                  Adresses mail des étudiants
                </Label>
                <Textarea
                  id="studentEmails"
                  name="studentEmails"
                  value={formData.studentEmails}
                  onChange={handleInputChange}
                  placeholder="Entrez les adresses mails étudiants
                  séparées par un point virgule (;)"
                  className="h-[60px] resize-none"
                  required
                />
              </fieldset>

              <fieldset className="space-y-2">
                <Label htmlFor="description" className="text-content font-content">
                  Description (facultatif)
                </Label>
                <Input
                  id="description"
                  name="description"
                  type="text"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Entrez une description (spé, rythme...)"
                  className="h-[49px]"
                />
              </fieldset>

              <div className="pt-4 flex justify-center md:justify-start">
                <Button 
                  type="submit" 
                  className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                >
                  Créer la classe
                  <MoveUpRight className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}