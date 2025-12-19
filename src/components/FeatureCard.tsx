import Image from "next/image";
import { Card, CardTitle, CardDescription } from "./ui/card";

export type FeatureType = {
  title?: string;
  titleLines?: string[];
  titleNoWrap?: boolean;
  desc?: string;
  descLines?: string[];
  scribble?: string;
  tone?: "yellow" | "white" | "orange" | string;
  height?: number;
  offsetY?: number;
  bgClass?: string;
  textClass?: string;
};

export interface FeatureCardProps {
  feature: FeatureType;
  toneClasses: string;
  textClass?: string;
  height?: number;
  marginTop?: number;
}

const FeatureCard = ({
  feature,
  toneClasses,
  textClass = "text-black",
  height,
  marginTop,
}: FeatureCardProps) => {
  return (
    <Card
      className={`relative flex flex-col justify-end items-start gap-4 lg:gap-6 isolation-auto rounded-2xl lg:rounded-[18px] p-6 sm:p-8 lg:p-10 xl:p-[60px] w-full shadow-sm ${toneClasses}`}
      style={{
        height: height ? `${height}px` : "auto",
        minHeight: height ? `${height}px` : "400px",
        marginTop: marginTop ? `${marginTop}px` : undefined,
      }}
    >
      {feature.title === "Double satisfaction" && (
        <Image
          src="/images/arrow3.svg"
          alt="Décor flèche pour la carte Double satisfaction"
          width={76}
          height={78}
          className="absolute -top-6 sm:-top-8 right-16 sm:right-20 lg:right-24 xl:right-28 w-12 h-12 sm:w-16 sm:h-16 lg:w-[76px] lg:h-[78px] pointer-events-none select-none"
        />
      )}
      {feature.scribble && (
        <span
          className={`absolute top-4 sm:top-5 lg:top-6 right-3 sm:right-4 lg:right-6 block text-center rotate-[15deg] text-sm sm:text-base lg:text-lg xl:text-xl max-w-[120px] sm:max-w-[140px] lg:max-w-[160px] break-words leading-[1.3] font-fantasy ${textClass}`}
        >
          {feature.scribble}
        </span>
      )}

      <CardTitle
        className={`text-xl sm:text-2xl lg:text-3xl xl:text-[38px] leading-tight break-words mb-1 w-full font-title font-normal ${textClass}`}
        style={{
          hyphens: "auto",
          wordBreak: "break-word",
          overflowWrap: "break-word",
        }}
      >
        {Array.isArray(feature.titleLines)
          ? feature.titleLines.map((line: string, i: number) => (
              <span key={i} className="block">
                {line}
              </span>
            ))
          : feature.title}
      </CardTitle>

      <CardDescription
        className={`text-xs sm:text-sm lg:text-[13px] leading-relaxed whitespace-pre-line break-words w-full font-content font-normal ${textClass}`}
        style={{
          wordBreak: "break-word",
          overflowWrap: "break-word",
        }}
      >
        {Array.isArray(feature.descLines)
          ? feature.descLines.map((line: string, i: number) => (
              <span key={i} className="block">
                {line}
              </span>
            ))
          : feature.desc}
      </CardDescription>
    </Card>
  );
};
export default FeatureCard;
