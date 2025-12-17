"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import images from "@/constants/images";

import { featuresData } from "@/data/featureData";
import FeatureCard from "@/components/FeatureCard";
import ContinuousMarquee from "@/components/common/ContinuousMarquee";

export default function Page() {
  const getFeatureTone = (feature: (typeof featuresData)[number]) => {
    const textColor = "#2F2E2C";

    const toneClasses =
      feature.bgClass ??
      (feature.tone === "yellow"
        ? "bg-secondary-light"
        : feature.tone === "orange"
        ? "bg-primary-light"
        : "bg-white");

    const bgStyle: React.CSSProperties | undefined = undefined;

    return { toneClasses, textColor, bgStyle };
  };

  return (
    <div className="bg-background min-h-screen">
      <main>
        <section className="relative">
          {/* HERO (clipped) */}
          <div className="relative pt-28 lg:pt-60 pb-16 overflow-hidden">
            {/* Angled background that ends exactly at the marquee border */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-secondary-dark/20"
              style={{
                clipPath:
                  "polygon(0% 0%, 100% 0%, 100% calc(100% - 80px), 0% 100%)",
              }}
            />
            <div className="container mx-auto px-4 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-6 relative">
                <h1 className="text-title font-title leading-title text-content">
                  <span className="relative inline-block">
                    Collectez
                    <Image
                      src="/images/arrow1.svg"
                      alt="Décor flèche (SVG)"
                      width={64}
                      height={64}
                      className="absolute -right-12 -top-6 md:-right-16 md:-top-2 w-12 h-12 md:w-16 md:h-16 pointer-events-none select-none"
                    />
                  </span>
                  <br />
                  les{" "}
                  <span className="underline decoration-primary-dark decoration-[6px] underline-offset-8">
                    retours
                  </span>{" "}
                  des <br />
                  étudiants en live
                </h1>

                <ul className="mt-6 space-y-2 text-content font-content text-base">
                  <li className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="text-content text-xl leading-none"
                    >
                      +
                    </span>
                    de retours d’étudiants
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="text-content text-xl leading-none"
                    >
                      +
                    </span>
                    de satisfaction
                  </li>
                </ul>

                <div className="mt-8">
                  <Button
                    className="bg-secondary-dark text-content hover:bg-secondary-light hover:border hover:border-solid hover:border-secondary-dark w-fit h-[56px] rounded-[8px] px-[26px] py-[20px]"
                    asChild
                  >
                    <Link
                      href="/signup"
                      className="inline-flex items-center justify-between"
                    >
                      Essayez gratuitement
                      <ArrowUpRight className="ml-2" />
                    </Link>
                  </Button>

                  <p className="mt-3 font-content text-[12px] text-content font-semibold">
                    4 mois d’essai illimités. Facturation simple par<br></br>{" "}
                    classe une fois la période d’essai terminée.
                  </p>
                </div>

                <Image
                  src="/images/arrow2.svg"
                  alt="Décor (placeholder)"
                  width={64}
                  height={64}
                  className="hidden md:block mt-8 w-12 h-12 md:w-16 md:h-16 -ml-8 md:-ml-12"
                />
              </div>
            </div>
            <div className="relative z-10 mx-auto mt-10 flex justify-center lg:absolute lg:right-0 lg:top-36 lg:mt-0 lg:justify-end pointer-events-none">
              <Image
                src={images.Banner}
                alt="Izzzi application screenshot"
                className="w-[320px] sm:w-[420px] md:w-[520px] lg:w-[1100px] h-auto max-w-[60vw]"
                sizes="(min-width: 1024px) 620px, (min-width: 768px) 520px, (min-width: 640px) 420px, 320px"
                priority
              />
            </div>
          </div>
          {/* MARQUEE (not clipped) */}
          <div className="relative z-[60] -mt-12 pointer-events-none">
            <div className="rotate-[3deg] bg-primary-dark shadow-lg">
              <div className="px-4 py-3 md:py-4 overflow-x-hidden">
                <ContinuousMarquee
                  ariaLabel="Bandeau informations produit"
                  speed={70}
                  gap={32}
                  play
                  pauseOnHover={false}
                  pauseOnClick={false}
                  gradient={false}
                  className="pointer-events-none"
                  items={[
                    <span className="font-title text-white">
                      100% Made in france
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">
                      Assistance via IA
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">
                      Retours sincères
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">
                      Qualiopi Friendly
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">Pôle qualité</span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">
                      Version gratuite à vie
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                    <span className="font-title text-white">
                      +73% de retours
                    </span>,
                    <span className="font-title text-white text-2xl">•</span>,
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full mt-16">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <div className="block sm:hidden">
              <Carousel className="w-full">
                <CarouselContent>
                  {featuresData.map((feature) => {
                    const { toneClasses, textColor, bgStyle } =
                      getFeatureTone(feature);

                    return (
                      <CarouselItem
                        key={feature.title ?? feature.titleLines?.join(" / ")}
                        className="flex justify-center"
                      >
                        <FeatureCard
                          feature={feature}
                          toneClasses={toneClasses}
                          bgStyle={bgStyle}
                          textColor={textColor}
                          height={feature.height ?? 452}
                          marginTop={feature.offsetY ?? 0}
                        />
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>

                <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2" />
                <CarouselNext className="right-2 top-1/2 -translate-y-1/2" />
              </Carousel>
            </div>

            <div className="hidden sm:grid justify-center [grid-template-columns:repeat(1,369px)] sm:[grid-template-columns:repeat(2,369px)] lg:[grid-template-columns:repeat(3,369px)] gap-x-[30px]">
              {featuresData.map((feature) => {
                const { toneClasses, textColor, bgStyle } =
                  getFeatureTone(feature);

                const unit = 10;
                const span = Math.ceil((feature.height ?? 452) / unit);

                return (
                  <FeatureCard
                    key={feature.title ?? feature.titleLines?.join(" / ")}
                    feature={feature}
                    toneClasses={toneClasses}
                    bgStyle={bgStyle}
                    textColor={textColor}
                    height={feature.height}
                    marginTop={feature.offsetY ?? 0}
                    gridRowEnd={`span ${span}`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center justify-items-center lg:justify-items-start">
            <div className="lg:col-span-4 w-[369px] mx-auto lg:ml-[40px]">
              <Card className="w-[369px] h-[428px] rounded-2xl bg-white shadow px-6 py-6 text-content flex flex-col lg:text-left">
                <CardTitle className="font-title text-[54px] leading-[62px]">
                  <span className="block">+73%</span>
                  <span className="block text-[18px] leading-[24px] font-content font-semibold mt-2">
                    de retours collectés en moyenne*
                  </span>
                </CardTitle>

                <CardDescription className="font-content text-[15px] leading-[24px] mt-6">
                  <span className="block">
                    Les étudiants savent que leur avis
                  </span>
                  <span className="block">change leur cours, pas celui du</span>
                  <span className="block">prochain semestre.</span>
                  <span className="block">&nbsp;</span>
                  <span className="block">
                    Résultat : ils répondent plus, mieux, et
                  </span>
                  <span className="block">plus vite.</span>
                </CardDescription>

                <p className="font-content text-[13px] mt-auto opacity-70">
                  *par rapport aux méthodes conventionnelles
                </p>
              </Card>
            </div>

            <div className="lg:col-span-7 w-full max-w-[760px] mx-auto">
              <div className="relative rounded-2xl overflow-hidden h-[428px] w-[369px] sm:w-[480px] md:w-[640px] lg:w-[760px] mx-auto lg:ml-[20px]">
                <Image
                  src="/images/landing-page5.jpg"
                  alt="Illustration"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 760px, (min-width: 768px) 640px, (min-width: 640px) 480px, 369px"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full mb-8 hidden sm:block">
          <div className="mx-auto max-w-[1200px] px-4">
            <div className="rounded-3xl bg-primary-dark text-white px-6 py-12 flex flex-col items-center gap-6">
              <h3
                className="font-title text-headline text-center text-white"
                style={{ color: "white" }}
              >
                Créez une classe test <br />
                en quelques minutes.
              </h3>
              <p
                className="font-content text-[15px] text-center opacity-90 text-white"
                style={{ color: "white" }}
              >
                C’est gratuit. 4 mois en illimité. Sans carte.
                <br /> Vos premiers retours sont immédiats.
              </p>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block relative -top-8 md:-top-5"
                >
                  <svg
                    width="39"
                    height="67"
                    viewBox="0 0 39 67"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[39px] h-[67px] text-secondary-dark"
                  >
                    <path
                      d="M21.9748 3.50749C21.9748 3.50749 2.14927 21.4696 2.00045 37.646C1.84769 54.2504 40.5026 21.5344 36.4845 37.646C33.2497 50.6168 15.9448 64.6868 15.9448 64.6868"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.50677 2H23.0114V15.9443"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <Button
                  variant="secondary"
                  className="bg-secondary-dark text-content hover:bg-secondary-light flex items-center justify-center gap-2 w-[286px] h-[56px] rounded-[8px] pt-[20px] pr-[26px] pb-[20px] pl-[26px] ml-3 md:ml-6"
                  asChild
                >
                  <Link href="/signup">
                    Créer une classe gratuitement
                    <ArrowUpRight className="ml-2" />
                  </Link>
                </Button>
                <span
                  aria-hidden="true"
                  className="inline-block relative -top-8 md:-top-32"
                >
                  <svg
                    width="70"
                    height="72"
                    viewBox="0 0 70 72"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[69px] h-[71px] text-secondary-dark"
                  >
                    <path
                      d="M27.5761 63.5038C42.9187 59.8767 72.0854 38.5117 60.3095 21.3834C50.7018 7.40868 27.0088 8.80003 17.0057 18.128"
                      stroke="currentColor"
                      strokeWidth="4.65419"
                      strokeLinecap="round"
                    />
                    <path
                      d="M33.208 52.8581L27.1904 63.2809L38.0664 69.5602"
                      stroke="currentColor"
                      strokeWidth="4.65419"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
