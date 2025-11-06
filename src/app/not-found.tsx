import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Header from "@/components/layouts/header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="main-layout">
        <Header />
        <main className="min-h-[100vh] flex flex-col items-center justify-center bg-background px-4 py-16">
            <h1 className="font-title text-title md:text-title text-content text-center mb-4">
            Vous n’allez pas <br></br>collecter beaucoup <br></br>d’avis ici…
            </h1>
            <p className="font-content text-sm md:text-base text-content/80 text-center mb-8">
            Il semble que cette page n’existe pas ou ait été supprimée.
            </p>
            <Button
                variant="secondary"
                className="px-[26px] py-5 text-black bg-secondary-dark hover:bg-secondary-light border border-solid border-secondary-dark"
                asChild
            >
            <Link href="/" className="flex items-center gap-3">
                Revenir à l’accueil
                <ArrowUpRight className="w-4 h-4" />
            </Link>
            </Button>
        </main>
        </div>
    );
}