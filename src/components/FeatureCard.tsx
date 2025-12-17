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
  textColor: string;
  bgStyle?: React.CSSProperties;
  height?: number;
  marginTop?: number;
  gridRowEnd?: React.CSSProperties["gridRowEnd"];
}

const FeatureCard = ({
  feature,
  toneClasses,
  textColor,
  bgStyle,
  height,
  marginTop,
  gridRowEnd,
}: FeatureCardProps) => {
  return (
    <Card
      className={`relative flex flex-col justify-end items-start gap-[30px] isolation-auto rounded-[18px] pt-[60px] pr-[58px] pb-[60px] pl-[58px] w-[369px] shadow-sm ${toneClasses}`}
      style={{
        ...bgStyle,
        height,
        marginTop,
        gridRowEnd,
      }}
    >
      {feature.title === "Double satisfaction" && (
        <Image
          src="/images/arrow3.svg"
          alt="Décor flèche pour la carte Double satisfaction"
          width={76}
          height={78}
          className="absolute -top-8 right-[7rem] w-[76px] h-[78px] pointer-events-none select-none"
        />
      )}
      {feature.scribble && (
        <span
          className="absolute top-[26px] right-[24px] block text-center rotate-[15deg]"
          style={{
            fontFamily: "Pecita, cursive",
            fontSize: "22px",
            lineHeight: "27px",
            width: 118,
            height: 54,
            color: textColor,
          }}
        >
          {feature.scribble}
        </span>
      )}

      <CardTitle
        className="text-subtitle leading-[46px] mb-1"
        style={{
          fontFamily: '"Mochiy Pop One", sans-serif',
          fontWeight: 400,
          maxWidth: "327px",
          color: textColor,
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
        className="text-[13px] leading-[24px] whitespace-pre-line"
        style={{
          fontFamily: '"Poppins", sans-serif',
          fontWeight: 400,
          maxWidth: "327px",
          color: "#2F2E2C",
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
