"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";
import HashtagSection from "@/components/layouts/hashtag";

export default function ContactSuccessPage() {
    return (
        <div className="min-h-screen w-full bg-background">
            <div className="max-w-7xl mx-auto px-5 md:px-4 py-10 md:py-16">
                <div className="flex flex-col items-center text-center gap-6 md:gap-8">
                <h1 className="font-title text-[22px] md:text-subtitle leading-tight text-content">
                    Merci pour votre <br></br>message
                </h1>
                <p className="font-content text-sm md:text-base text-muted-foreground max-w-2xl">
                    Nous vous recontactons sous 24h ouvrées pour <br></br>échanger sur vos besoins
                    et vous proposer une <br></br>offre adaptée.
                </p>
                <Button
                    className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base w-[262px] h-[56px] gap-[1.99px] rounded-[8px]"
                    asChild
                >
                    <Link href="/">
                    Retourner à l&rsquo;accueil
                    <MoveUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </Button>
                </div>
            </div>

            <HashtagSection backgroundClassName="bg-background" />
        </div>
    );
}