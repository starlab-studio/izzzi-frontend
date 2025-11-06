"use client";

import React from "react";
import { createPortal } from "react-dom";

type ModalProps = {
    open: boolean;
    onClose: () => void;
    title?: string;
    children?: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: ModalProps) {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !open) return null;

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
        >
        <div
            className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full"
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
            {title && (
                <h2 className="font-title text-2xl text-content mb-4">{title}</h2>
            )}
            <div>{children}</div>
            </div>
        </div>
        </div>,
        document.body
    );
}