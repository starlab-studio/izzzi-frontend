"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import HashtagSection from "@/components/layouts/hashtag";

export default function ContactSuccessPage() {
    return (
        <div className="min-h-screen max-w-custom-xl bg-background">
            <div className="container mx-auto flex flex-col items-center gap-10 pt-24 pb-10 px-4">
                <div className="text-center space-y-3 mb-4">
                    <h1 className="font-title text-[22px] md:text-subtitle leading-tight text-content">
                        Merci pour votre <br></br>message
                    </h1>
                    <p className="font-content text-sm md:text-base text-muted-foreground max-w-2xl">
                        Nous vous recontactons sous 24h ouvrées pour <br></br>échanger sur vos besoins
                        et vous proposer une <br></br>offre adaptée.
                    </p>
                    <Button
                        className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base w-[262px] h-[56px] gap-2 rounded-[8px]"
                        asChild
                    >
                        <Link href="/">
                        Retourner à l&rsquo;accueil
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </Button>
                </div>
            </div>

            <HashtagSection backgroundClassName="bg-background" />
        </div>
    );
}