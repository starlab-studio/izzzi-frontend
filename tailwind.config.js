/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "h-[400px]",
    "h-[406px]",
    "h-[452px]",
    "h-[509px]",
    "h-[583px]",
    "min-h-[400px]",
    "min-h-[406px]",
    "min-h-[452px]",
    "min-h-[509px]",
    "min-h-[583px]",

    "mt-[-162px]",
    "mt-[-83px]",
    "mt-[0px]",
    "mt-[20px]",
    "mt-[74px]",
    "mt-[177px]",
    ...Array.from({ length: 21 }, (_, i) => `[grid-row-end:span_${i + 40}]`),
  ],
  theme: {
    extend: {
      screens: {
        xs: "320px",
        xssm: "375px",
        xsmd: "425px",
      },
      spacing: {
        128: "32rem",
        144: "36rem",
        card: "2.5rem", // 40px
      },
      borderRadius: {
        "8px": "8px",
        "18px": "18px",
      },
      colors: {
        background: "#F4F4F4",
        foreground: "#0A0A0A",
        primary: {
          foreground: "#FAFAFA",
          light: "#F69D04",
          dark: "#F26103",
        },
        secondary: {
          foreground: "#171717",
          light: "#FFF9D8",
          dark: "#FFE552",
        },
        muted: {
          foreground: "#737373",
        },
        accent: {
          foreground: "#171717",
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FAFAFA",
        },
        border: "#E5E5E5",
        "gris-10": "#EAEAE9",
        input: {
          default: "#EAEAE9",
          normal: "#E0E0E0",
          error: "#F26103",
        },
        ring: "#0A0A0A",
        tertiary: "#106721",
        quaternary: {
          light: "#2F2E2C",
          dark: "#2F2E2C",
        },
        content: "#2F2E2C",
        card: {
          light: "var(--card-light)",
        },
        "border-light": "var(--border-light)",
      },
      fontFamily: {
        title: ["Mochiy Pop One", "sans-serif"],
        content: ["Poppins", "sans-serif"],
        fantasy: ["Pecita", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
      },
      fontWeight: {
        regular: 400,
        semibold: 600,
      },
      height: {
        input: "49px",
      },
      maxWidth: {
        "custom-xl": "1728px",
        "auth-form": "438px",
      },
      fontSize: {
        title: "42px",
        subtitle: "32px",
        headline: "22px",
      },
      lineHeight: {
        title: "125%",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        // Larger, balloon-like floating paths (different trajectories)
        "hashtag-float-a": {
          "0%": { transform: "translate(0, 0) rotate(-10deg)" },
          "25%": { transform: "translate(18px, -20px) rotate(8deg)" },
          "50%": { transform: "translate(0, -35px) rotate(15deg)" },
          "75%": { transform: "translate(-22px, -12px) rotate(-12deg)" },
          "100%": { transform: "translate(0, 0) rotate(-10deg)" },
        },
        "hashtag-float-b": {
          "0%": { transform: "translate(0, 0) rotate(12deg)" },
          "20%": { transform: "translate(-16px, -18px) rotate(-14deg)" },
          "50%": { transform: "translate(-6px, -36px) rotate(-8deg)" },
          "80%": { transform: "translate(22px, -14px) rotate(18deg)" },
          "100%": { transform: "translate(0, 0) rotate(12deg)" },
        },
        "hashtag-float-c": {
          "0%": { transform: "translate(0, 0) rotate(-18deg)" },
          "30%": { transform: "translate(14px, -24px) rotate(10deg)" },
          "60%": { transform: "translate(0, -40px) rotate(22deg)" },
          "90%": { transform: "translate(-18px, -16px) rotate(-15deg)" },
          "100%": { transform: "translate(0, 0) rotate(-18deg)" },
        },
        "hashtag-float-d": {
          "0%": { transform: "translate(0, 0) rotate(15deg)" },
          "25%": { transform: "translate(-22px, -16px) rotate(-20deg)" },
          "55%": { transform: "translate(10px, -38px) rotate(10deg)" },
          "85%": { transform: "translate(24px, -12px) rotate(24deg)" },
          "100%": { transform: "translate(0, 0) rotate(15deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "hashtag-float-a": "hashtag-float-a 14s ease-in-out infinite",
        "hashtag-float-b": "hashtag-float-b 16s ease-in-out infinite",
        "hashtag-float-c": "hashtag-float-c 18s ease-in-out infinite",
        "hashtag-float-d": "hashtag-float-d 20s ease-in-out infinite",
      },
    },
  },
  plugins: [import("tailwindcss-animate")],
};
