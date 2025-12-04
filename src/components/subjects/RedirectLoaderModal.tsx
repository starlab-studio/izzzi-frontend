"use client";

import { createPortal } from "react-dom";

type Props = { open: boolean };

export default function RedirectLoaderModal({ open }: Props) {
  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-10 text-center">
        <div className="mx-auto size-28 rounded-full border-[14px] border-yellow-300 border-t-transparent animate-spin" />
        <p className="font-title text-xl text-content mt-8">
          Votre matière a bien été ajoutée.
        </p>
        <p className="font-content text-base text-content/70 mt-2">
          Redirection en cours...
        </p>
      </div>
    </div>,
    document.body
  );
}