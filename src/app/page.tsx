"use client";
import Link from "next/link";

import { MoveUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/store/theme.store";

export default function Home() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  return (
    <div className="bg-background min-h-screen pt-[80px]">
      <main>
        <h1 className="text-title font-title leading-title">
          Collectez <br /> les retours des <br /> étudiants en live
        </h1>
        <p className="text-2xl font-fantasy">The current theme is {theme}</p>
        <Button onClick={toggleTheme}>
          Toggle
          <MoveUpRight />
        </Button>

        <ul>
          <li>
            <Link href="/about">À propos</Link>
          </li>
          <li>
            <Link href="/profile">Mon profil</Link>
          </li>
        </ul>
      </main>
    </div>
  );
}
