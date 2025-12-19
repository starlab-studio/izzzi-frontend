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
import HashtagSection from "@/components/layouts/hashtag";

export default function Page() {
  const getFeatureTone = (feature: (typeof featuresData)[number]) => {
    const toneClasses =
      feature.bgClass ??
      (feature.tone === "yellow"
        ? "bg-secondary-light"
        : feature.tone === "orange"
        ? "bg-primary-light"
        : "bg-white");

    const textClass = feature.textClass;

    return { toneClasses, textClass };
  };

  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <main className="flex flex-col">
        <section className="relative">
          <div className="relative pt-28 lg:pt-60 pb-80 sm:pb-128 md:pb-0 lg:pb-16 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-secondary-dark/20 [clip-path:polygon(0%_0%,100%_0%,100%_calc(100%_-_80px),0%_100%)]"
            />
            <div className="container mx-auto px-4 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-6 relative">
                <h1 className="text-3xl lg:text-title font-title leading-title text-content">
                  <span className="relative inline-block">
                    Collectez
                    <Image
                      src="/images/arrow1.svg"
                      alt="Décor flèche (SVG)"
                      width={64}
                      height={64}
                      className="absolute -right-12 -top-6 md:-right-16 w-12 h-12 md:w-16 md:h-16 pointer-events-none select-none"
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
            <div className="relative z-10 mx-auto mt-10 flex justify-center md:absolute md:right-0 md:top-36 md:mt-0 md:justify-end pointer-events-none">
              <Image
                src={images.Banner}
                alt="Izzzi application screenshot 1"
                className="
                  h-auto max-w-[80vw] absolute right-0
                  -bottom-[300px]
                  [@media(min-width:375px)]:-bottom-[350px]
                  [@media(min-width:425px)]:-bottom-[400px]
                  sm:-bottom-[670px]
                  md:bottom-0 md:relative md:max-w-[50vw]
                  lg:max-w-[55vw]
                  xl:max-w-[60vw]
                "
                priority
              />
              <Image
                src={images.BannerUnion}
                alt="Izzzi application screenshot 2"
                className="hidden lg:block absolute right-0 bottom-80 max-w-[22vw]"
              />
            </div>
          </div>

          <div className="relative z-[60] -mt-12 md:-mt-28 lg:-mt-10 pointer-events-none">
            <div className="rotate-[3deg] bg-primary-dark shadow-lg -mx-4">
              <div className="px-4 py-2 overflow-x-hidden">
                <ContinuousMarquee
                  ariaLabel="Bandeau informations produit"
                  speed={80}
                  gap={10}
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
          <div className="container mx-auto py-4">
            <div className="w-full sm:hidden">
              <Carousel className="w-full">
                <CarouselContent className="-ml-2">
                  {featuresData.map((feature) => {
                    const { toneClasses, textClass } = getFeatureTone(feature);

                    return (
                      <CarouselItem
                        key={feature.title ?? feature.titleLines?.join(" / ")}
                        className="pl-2 basis-full"
                      >
                        <div className="w-full px-4">
                          <FeatureCard
                            feature={feature}
                            toneClasses={toneClasses}
                            textClass={textClass}
                          />
                        </div>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>

                <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2" />
                <CarouselNext className="right-2 top-1/2 -translate-y-1/2" />
              </Carousel>
            </div>

            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 sm:px-6 lg:px-8">
              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none bg-secondary-dark h-[400px] sm:h-[400px] lg:h-[452px] min-h-[400px] sm:min-h-[400px] lg:min-h-[452px] mt-0 sm:mt-0 lg:mt-[74px] border-0">
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-black">
                  Ne soyez plus désolé
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-black"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  Amélioration continue
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-black"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Améliorez vos cours pendant qu'ils sont
                  </span>
                  <span className="block">
                    en cours. Recueillez les retours à chaud,
                  </span>
                  <span className="block">
                    ajustez immédiatement. Ne laissez pas
                  </span>
                  <span className="block">vos étudiants repartir déçus.</span>
                </CardDescription>
              </Card>

              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none bg-white h-[400px] sm:h-[400px] lg:h-[452px] min-h-[400px] sm:min-h-[400px] lg:min-h-[452px] mt-0 sm:mt-0 lg:mt-[177px]">
                <Image
                  src="/images/arrow3.svg"
                  alt="Décor flèche pour la carte Double satisfaction"
                  width={76}
                  height={78}
                  className="absolute -top-6 sm:-top-10 lg:-top-14 right-12 sm:right-14 lg:right-16 xl:right-24 w-12 h-12 sm:w-16 sm:h-16 lg:w-[76px] lg:h-[78px] pointer-events-none select-none"
                />
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-black">
                  Mieux que <br /> mieux !
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-black"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  Double <br /> satisfaction
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-black"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Vos étudiants sont écoutés. Vous
                  </span>
                  <span className="block">
                    intervenez au bon moment. Résultat : un
                  </span>
                  <span className="block">vrai sentiment d'écoute et une</span>
                  <span className="block">progression immédiate.</span>
                </CardDescription>
              </Card>

              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none border-none bg-primary-dark h-[400px] sm:h-[400px] lg:h-[583px] min-h-[400px] sm:min-h-[400px] lg:min-h-[583px]">
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-white">
                  Vous n'avez <br /> pas le temps !
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-white"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  L'IA est la pour <br />
                  vous assister
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-white"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Elle repère les retours sensibles, vous
                  </span>
                  <span className="block">
                    notifie et vous aide à formuler une
                  </span>
                  <span className="block">réponse efficace.</span>
                </CardDescription>
              </Card>

              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none bg-white h-[400px] sm:h-[400px] lg:h-[509px] min-h-[400px] sm:min-h-[400px] lg:min-h-[509px] transform-none sm:transform-none lg:-translate-y-[83px] z-0 sm:z-0 lg:z-[1]">
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-black">
                  Mieux que <br /> mieux !
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-black"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  Qualiopi Friendly
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-black"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Les deux indicateurs principaux de
                  </span>
                  <span className="block">
                    Qualiopi validé avec un seul outil.
                  </span>
                  <span className="block">&nbsp;</span>
                  <span className="block">
                    Indicateur 30 : Recueil des appréciations
                  </span>
                  <span className="block">&nbsp;</span>
                  <span className="block">
                    Indicateur 31 : Traitement des réclamations
                  </span>
                </CardDescription>
              </Card>

              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none border-none bg-primary-light h-[400px] sm:h-[400px] lg:h-[406px] min-h-[400px] sm:min-h-[400px] lg:min-h-[406px] mt-0 sm:mt-0 lg:mt-[20px]">
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-black">
                  Même <br /> pas peur !
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-black"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  Retours garantis <br /> 100% sincères
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-black"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Des retours vraiment libres. Vos
                  </span>
                  <span className="block">
                    étudiants répondent sans compte, en
                  </span>
                  <span className="block">
                    toute confidentialité. Les retours sont
                  </span>
                  <span className="block">anonymes par défaut.</span>
                </CardDescription>
              </Card>

              <Card className="relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-none bg-secondary-dark h-[400px] sm:h-[400px] lg:h-[452px] min-h-[400px] sm:min-h-[400px] lg:min-h-[452px] transform-none sm:transform-none lg:-translate-y-[26px] z-0 sm:z-0 lg:z-[1]">
                <span className="absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy text-black">
                  C'est trop <br /> zzzz !
                </span>
                <CardTitle
                  className="text-2xl leading-tight break-words mb-1 w-full font-title font-normal text-black"
                  style={{
                    hyphens: "auto",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  Prêt en 10 <br /> minutes chrono
                </CardTitle>
                <CardDescription
                  className="text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal text-black"
                  style={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  <span className="block">
                    Import CSV, génération automatique de
                  </span>
                  <span className="block">
                    QR code, lien à partager. Vos étudiants
                  </span>
                  <span className="block">
                    accèdent directement à leur formulaire,
                  </span>
                  <span className="block">sans friction.</span>
                </CardDescription>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-center justify-items-center lg:justify-items-start">
            <div className="lg:col-span-4 w-full h-full">
              <Card className="h-full bg-white px-6 py-6 text-content flex flex-col lg:text-left !rounded-8px shadow-none">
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

            <div className="lg:col-span-8 w-full h-full rounded-8px overflow-hidden">
              <Image
                src="/images/landing-page5.jpg"
                alt="Illustration"
                width={760}
                height={428}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="w-full mb-8">
          <div className="container mx-auto px-4">
            <div className="rounded-8px bg-primary-dark text-white px-6 py-12 flex flex-col items-center gap-6">
              <h3 className="font-title text-headline text-center text-white">
                Créez une classe test <br />
                en quelques minutes.
              </h3>
              <p className="font-content text-[15px] text-center opacity-90 text-white">
                C'est gratuit. 4 mois en illimité. Sans carte.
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
        <section className="my-4">
          <HashtagSection backgroundClassName="transparent" />
        </section>
      </main>
    </div>
  );
}
