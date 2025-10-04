"use client";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/store/theme.store";
import { SearchBar } from "@/components/ui/searchbar";
import React from "react";

export default function Page() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [query, setQuery] = React.useState("");
  return (
    <div className="bg-background min-h-screen">
      <main>
        <h1 className="text-title font-title leading-title">
          Collectez <br /> les retours des <br /> étudiants en live
        </h1>
        <p className="text-2xl font-fantasy">The current theme is {theme}</p>
        <Button onClick={toggleTheme}>
          Toggle
          <MoveUpRight />
        </Button>

        <div className="max-w-md">
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={(q) => console.log("Recherche:", q)}
            placeholder="Tapez votre recherche ici"
          />
        </div>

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
