import jsPDF from "jspdf";
import { ClassDetails, ClassSubjectDetails } from "@/types/class";

interface ExportClassData {
  classDetails: ClassDetails;
  subjects: ClassSubjectDetails[];
}

export async function exportClassToPDF(data: ExportClassData): Promise<void> {
  const { classDetails, subjects } = data;
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  const checkPageBreak = (requiredHeight: number) => {
    if (yPosition + requiredHeight > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };

  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("Rapport de Classe Archivée", pageWidth / 2, yPosition, {
    align: "center",
  });
  yPosition += 15;

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Informations de la classe", margin, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  
  const classInfo = [
    { label: "Nom de la classe", value: classDetails.name },
    { label: "Code", value: classDetails.code },
    { label: "Description", value: classDetails.description || "Aucune description" },
    { label: "Nombre d'étudiants", value: classDetails.student_count.toString() },
    { label: "Date de création", value: new Date(classDetails.created_at).toLocaleDateString("fr-FR") },
    { label: "Date d'archivage", value: classDetails.archived_at ? new Date(classDetails.archived_at).toLocaleDateString("fr-FR") : "N/A" },
  ];

  classInfo.forEach((info) => {
    checkPageBreak(8);
    doc.setFont("helvetica", "bold");
    doc.text(`${info.label}:`, margin, yPosition);
    doc.setFont("helvetica", "normal");
    const textWidth = doc.getTextWidth(info.value);
    const maxWidth = pageWidth - margin * 2 - 60;
    if (textWidth > maxWidth) {
      const lines = doc.splitTextToSize(info.value, maxWidth);
      doc.text(lines, margin + 50, yPosition);
      yPosition += lines.length * 6;
    } else {
      doc.text(info.value, margin + 50, yPosition);
      yPosition += 8;
    }
  });

  yPosition += 5;

  if (classDetails.students && classDetails.students.length > 0) {
    checkPageBreak(15);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Liste des étudiants", margin, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    
    classDetails.students.forEach((student, index) => {
      checkPageBreak(8);
      doc.text(`${index + 1}. ${student.email}`, margin + 5, yPosition);
      yPosition += 7;
    });

    yPosition += 5;
  }

  if (subjects && subjects.length > 0) {
    checkPageBreak(20);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Matières", margin, yPosition);
    yPosition += 10;

    subjects.forEach((subject, subjectIndex) => {
      checkPageBreak(30);
      
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(`${subjectIndex + 1}. ${subject.name}`, margin, yPosition);
      yPosition += 8;

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      
      if (subject.instructorName) {
        doc.text(`Enseignant: ${subject.instructorName}`, margin + 5, yPosition);
        yPosition += 6;
      }
      
      if (subject.instructorEmail) {
        doc.text(`Email: ${subject.instructorEmail}`, margin + 5, yPosition);
        yPosition += 6;
      }

      if (subject.firstCourseDate) {
        doc.text(
          `Premier cours: ${new Date(subject.firstCourseDate).toLocaleDateString("fr-FR")}`,
          margin + 5,
          yPosition
        );
        yPosition += 6;
      }

      if (subject.lastCourseDate) {
        doc.text(
          `Dernier cours: ${new Date(subject.lastCourseDate).toLocaleDateString("fr-FR")}`,
          margin + 5,
          yPosition
        );
        yPosition += 6;
      }

      if (subject.quizzes && subject.quizzes.length > 0) {
        yPosition += 3;
        doc.setFont("helvetica", "bold");
        doc.text("Questionnaires:", margin + 5, yPosition);
        yPosition += 6;
        doc.setFont("helvetica", "normal");

        subject.quizzes.forEach((quiz) => {
          checkPageBreak(15);
          const quizType = quiz.type === "during_course" ? "Pendant le cours" : "Après le cours";
          const quizStatus = quiz.status === "active" ? "Actif" : quiz.status === "closed" ? "Fermé" : "Brouillon";
          
          doc.text(`  - ${quizType} (${quizStatus})`, margin + 10, yPosition);
          yPosition += 5;
          
          if (quiz.responseCount !== undefined) {
            doc.text(`    Réponses: ${quiz.responseCount}`, margin + 15, yPosition);
            yPosition += 5;
          }
        });
      }

      yPosition += 8;
    });
  } else {
    checkPageBreak(10);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Aucune matière dans cette classe.", margin, yPosition);
    yPosition += 10;
  }

  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.text(
      `Page ${i} sur ${totalPages} - Généré le ${new Date().toLocaleDateString("fr-FR")}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: "center" }
    );
  }

  const filename = `classe-${classDetails.name.replace(/\s+/g, "-")}-${new Date().toISOString().split("T")[0]}.pdf`;

  doc.save(filename);
}
