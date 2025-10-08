"use client";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/store/theme.store";
import { SearchBar } from "@/components/ui/searchbar";
import React from "react";
import { Input } from "@/components/ui/input"; 
import { Label } from "@/components/ui/label";

export default function Page() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [query, setQuery] = React.useState("");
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

        <div className="space-y-6 max-w-md mt-2 ml-4">
          <h3 className="text-lg font-medium mb-2">Input components</h3>
          <div>
            <Input placeholder="Input sans label..." />
          </div>
          <div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
          </div>
          <div>
          </div>
        </div>
      </main>
    </div>
  );
}
