"use client";

import { useThemeStore } from "@/store/theme.store";

function About() {
  const theme = useThemeStore((state) => state.theme);
  return (
    <div>
      <h1>About</h1>

      <p>The current theme is {theme}</p>
    </div>
  );
}
export default About;
