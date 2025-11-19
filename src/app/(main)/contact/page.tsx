"use client";

import React from "react";
import HashtagSection from "@/components/layouts/hashtag";
import ContactForm from "@/components/forms/contactForm";

function ContactPage() {
    return (
        <div className="min-h-screen max-w-custom-xl bg-background">
            <div className="container mx-auto flex flex-col items-center gap-10 pt-24 pb-10 px-4">
                <div className="text-center space-y-3 mb-4">
                    <h1 className="font-title text-[22px] md:text-subtitle leading-tight text-content">
                        Votre établissement dépasse nos <br className="hidden md:block" />
                        formules standards ?
                    </h1>
                    <p className="font-content text-sm md:text-base text-muted-foreground">
                        L’équipe Izzzi vous accompagne pour créer une offre adaptée à votre nombre de
                        <br className="hidden md:block" />
                        classes, à vos besoins spécifiques ou à vos exigences administratives.
                    </p>
                </div>
                <div className="mx-auto w-full max-w-2xl bg-white border border-input-normal rounded-lg shadow-sm p-5 md:p-6">
                    <ContactForm />
                </div>
            </div>

            <div className="mt-12">
                <HashtagSection />
            </div>
        </div>
    );
};

export default ContactPage;