"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import HashtagSection from "@/components/layouts/hashtag";

export default function ContactSuccessPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <div className="flex-1 flex items-center justify-center py-24">
                <div className="container mx-auto flex flex-col items-center gap-10 px-4">
                    <div className="text-center space-y-6 max-w-2xl">
                        <h1 className="font-title text-headline md:text-subtitle leading-tight text-content">
                            Merci pour votre <br className="hidden md:block" />message
                        </h1>
                        <p className="font-content text-sm md:text-base text-muted-foreground">
                            Nous vous recontactons sous 24h ouvrées pour{" "}
                            <br className="hidden md:block" />
                            échanger sur vos besoins et vous proposer une{" "}
                            <br className="hidden md:block" />
                            offre adaptée.
                        </p>
                        <div className="flex justify-center pt-4">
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
                </div>
            </div>

            <div className="mt-12">
                <HashtagSection />
            </div>
        </div>
    );
}