"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
                className="flex items-center justify-between gap-2 w-full min-w-0 overflow-hidden rounded-lg px-4 py-5 sm:px-6 sm:py-6 sm:w-72 md:w-80"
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
                className="bg-secondary-dark text-content flex items-center justify-between gap-2 w-full min-w-0 overflow-hidden rounded-lg px-4 py-5 sm:px-6 sm:py-6 sm:w-72"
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
            <Label className="font-title text-sm mb-1">
                {labels.errorsTitle ?? "Le CSV contient des points à corriger :"}
            </Label>
            <ul className="list-disc list-inside font-content text-sm space-y-1">
                {errors.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
            </div>
        )}
        </div>
    );
}