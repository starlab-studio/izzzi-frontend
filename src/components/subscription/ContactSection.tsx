"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";
import ApiRoutes from "@/constants/routes";

interface ContactSectionProps {
  onContactClick?: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onContactClick }) => {
  return (
    <div className="relative bg-primary-dark rounded-lg px-4 sm:px-8 md:px-20 lg:px-40 xl:px-60 2xl:px-[466px] py-12 sm:py-16 md:py-20 lg:py-[94px] flex flex-col items-center justify-center gap-6 md:gap-[30px] overflow-hidden">
      <div className="absolute left-4 bottom-6 sm:left-8 sm:bottom-10 md:left-16 md:bottom-16 lg:left-24 lg:bottom-20 xl:left-40 xl:bottom-24 2xl:left-60 2xl:bottom-28">
        <Image
          src="/images/arrowContactSection.svg"
          alt=""
          width={35}
          height={63}
          className="w-[20px] h-[36px] sm:w-[25px] sm:h-[45px] md:w-[28px] md:h-[50px] lg:w-[30px] lg:h-[54px] xl:w-[33px] xl:h-[59px] 2xl:w-[35px] 2xl:h-[63px]"
        />
      </div>
      <div className="absolute right-4 top-12 sm:right-8 sm:top-16 md:right-16 md:top-20 lg:right-24 lg:top-24 xl:right-40 xl:top-28 2xl:right-60 2xl:top-32 rotate-[13deg]">
        <Image
          src="/images/arrowContactSection-2.svg"
          alt=""
          width={70}
          height={72}
          className="w-[35px] h-[36px] sm:w-[45px] sm:h-[46px] md:w-[50px] md:h-[51px] lg:w-[55px] lg:h-[56px] xl:w-[60px] xl:h-[61px] 2xl:w-[70px] 2xl:h-[72px]"
        />
      </div>
      
      <h2 className="font-title text-2xl sm:text-3xl md:text-subtitle text-white text-center">
        Une question ?
      </h2>
      
      <p className="font-content text-sm sm:text-base text-white text-center max-w-[305px] px-4 sm:px-0">
        Écrivez-nous, on vous aide à trouver le plan adapté à vos besoins.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-[30px] w-full sm:w-auto px-4 sm:px-0">
        <div className="border border-white rounded-lg px-6 sm:px-10 py-2 sm:py-2 w-full sm:w-auto text-center">
          <p className="font-content text-sm sm:text-base text-white">hello@izzzi.io</p>
        </div>
        
        <Button
          asChild
          className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-6 sm:px-[26px] py-4 sm:py-5 rounded-lg w-full sm:w-auto"
        >
          <Link href={ApiRoutes.CONTACT_PAGE}>
            <span className="font-content text-sm sm:text-base">
              Nous contacter
            </span>
            <MoveUpRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ContactSection;

