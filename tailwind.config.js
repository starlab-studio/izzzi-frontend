const { error } = require('console');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        md: "2rem",
        lg: "2rem",
        xl: "2rem",
        "2xl": "2rem",
        "3xl": "2rem",
      },
    },
    colors: {
      primary: {
        light: "#F69D04",
        dark: "#F26103",
      },
      secondary: {
        light: "#FFF9D8",
        dark: "#FFE552",
      },
      tertiary: "#106721",
      quaternary: {
        light: "#2F2E2C",
        dark: "#2F2E2C",
      },
      background: {
        DEFAULT: "#F4F4F4",
        10: "#EAEAE9",
      },
      content: "#2F2E2C",
      white: "#FFFFFF",
    },
    extend: {
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        "4xl": "2rem",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          light: "#F69D04",
          dark: "#F26103",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          light: "#FFF9D8",
          dark: "#FFE552",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: {
          DEFAULT: "hsl(var(--input))",
          normal: "#E0E0E0",
          error: "#F26103",
        },
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        tertiary: "#106721",
        quaternary: {
          light: "#2F2E2C",
          dark: "#2F2E2C",
        },
        content: "#2F2E2C",
        "background-muted": "#F4F4F4",
      },
      fontFamily: {
        title: ["Mochiy Pop One", "sans-serif"],
        content: ["Poppins", "sans-serif"],
        fantasy: ["Pecita", "sans-serif"],
      },
      fontWeight: {
        regular: 400,
        semibold: 600,
      },
      screens: {
        "2xl": "1440px",
        "3xl": "1728px",
      },
      fontSize: {
        title: "58px",
        subtitle: "32px",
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
