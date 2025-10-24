"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Column } from "@/components/ui/table";
import { Upload, Download } from "lucide-react";

interface CsvImportProps<T> {
    onBulkCreate: (rows: T[]) => Promise<void>;
    parseCsv: (file: File) => Promise<T[]>;
    validateRows: (rows: T[]) => { valid: boolean; errors: string[] };
    downloadTemplate?: () => void;
    columns?: Column<T>[];
    labels?: {
        templateButton?: string;
        importButton?: string;
        errorsTitle?: string;
    };
}

export default function CsvImport<T>({
    onBulkCreate,
    parseCsv,
    validateRows,
    downloadTemplate,
    columns,
    labels = {},
}: CsvImportProps<T>) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [rows, setRows] = useState<T[]>([]);
    const [errors, setErrors] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const pickFile = () => inputRef.current?.click();

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const parsed = await parseCsv(file);
        const { valid, errors } = validateRows(parsed);
        setRows(parsed);
        setErrors(errors);
        if (!valid) {
            console.warn("CSV contient des erreurs:", errors);
        }
    };

    const handleEditRow = (updated: T, index: number) => {
        setRows((prev) => prev.map((r, i) => (i === index ? updated : r)));
    };

    const handleDeleteRow = (_row: T, index: number) => {
        setRows((prev) => prev.filter((_, i) => i !== index));
    };

    const handleCreateAll = async () => {
        const { valid, errors } = validateRows(rows);
        setErrors(errors);
        if (!valid) return;
        setLoading(true);
        try {
        await onBulkCreate(rows);
        setRows([]);
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
            <Button
            variant="outline"
            className="h-[56px] rounded-lg border flex items-center justify-between gap-2 w-full min-w-0 px-3 py-0 overflow-hidden sm:px-[26px] sm:py-[20px] sm:w-[290px] md:w-[300px] lg:w-[320px] xl:w-[330px] 2xl:w-[336px] 3xl:w-[342px]"
            onClick={() => downloadTemplate?.()}
            title={labels.templateButton ?? "Télécharger notre modèle CSV"}
            >
            <span className="flex items-center gap-2 max-[320px]:gap-1 min-w-0">
                <span className="font-content text-sm sm:text-base max-[320px]:text-xs truncate">
                {labels.templateButton ?? "Télécharger notre modèle CSV"}
                </span>
            </span>
            <Upload className="w-4 h-4 flex-shrink-0" />
            </Button>

            <Button
            className="bg-secondary-dark text-content h-[56px] rounded-lg w-full min-w-0 px-3 py-0 flex items-center justify-between gap-2 overflow-hidden sm:px-[26px] sm:py-5 sm:w-[281px]"
            onClick={pickFile}
            title={labels.importButton ?? "Importer un fichier CSV"}
            >
            <span className="flex items-center gap-2 max-[320px]:gap-1 min-w-0">
                <span className="font-content text-sm sm:text-base max-[320px]:text-xs truncate">
                {labels.importButton ?? "Importer un fichier CSV"}
                </span>
            </span>
            <Download className="w-4 h-4 flex-shrink-0" />
            </Button>

            <input ref={inputRef} onChange={handleFile} type="file" accept=".csv" hidden />
        </div>

        {errors.length > 0 && (
            <div className="border border-input-normal bg-background-muted text-content rounded-md p-3">
            <p className="font-title text-sm mb-1">
                {labels.errorsTitle ?? "Le CSV contient des points à corriger :"}
            </p>
            <ul className="list-disc list-inside font-content text-sm space-y-1">
                {errors.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
            </div>
        )}
        </div>
    );
}