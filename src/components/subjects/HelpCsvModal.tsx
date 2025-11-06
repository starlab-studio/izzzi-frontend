"use client";

import { ArrowUpRight } from "lucide-react";
import { createPortal } from "react-dom";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function HelpCsvModal({ open, onClose }: Props) {
    if (!open) return null;

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
        >
        <div
            className="relative bg-white rounded-2xl shadow-xl max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
        >
            <button
                aria-label="Fermer"
                className="absolute top-4 right-4 text-2xl leading-none text-content hover:text-primary"
                onClick={onClose}
            >
            ×
            </button>
            <div className="p-8 md:p-10">
                <h2 className="font-title text-2xl text-content mb-4">Comment ça marche ?</h2>
                <ul className="list-disc marker:text-content space-y-3 font-content text-lg text-content pl-6">
                    <li>Le format de date attendu est le format américain <br></br>(&ldquo;2025-01-31&rdquo; pour le 31 janvier 2025 par exemple)</li>
                    <li>Ne renommez pas les colonnes</li>
                    <li>Exportez bien en CSV</li>
                </ul>
                <div className="mt-8 flex justify-end">
                    <button
                        className="inline-flex items-center justify-center gap-3 w-[194px] h-[56px] rounded-[8px] bg-yellow-300 hover:bg-yellow-400 text-content px-6"
                        onClick={onClose}
                    >
                        J’ai compris
                        <ArrowUpRight />
                    </button>
                </div>
            </div>
        </div>
        </div>,
        document.body
    );
}