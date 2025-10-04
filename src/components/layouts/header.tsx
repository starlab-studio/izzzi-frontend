import Image from "next/image";
import Link from "next/link";
import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";

const Header = () => {
  return (
    <nav className="w-full py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <Image
            src={images.LogoHeader}
            alt="Logo IZZZI"
            className="text-content"
            width={112}
            height={53}
            priority
          />
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/subscription"
            className="text-sm font-medium underline-offset-4 hover:underline"
          >
            Nos tarifs
          </Link>

          <Button
            variant="secondary"
            className="bg-secondary-dark text-black hover:bg-secondary-dark"
            asChild
          >
            <Link href="/signup">
              S'inscrire
              <MoveUpRight />
            </Link>
          </Button>

          <Button
            variant="outline"
            className="bg-background text-black hover:bg-background"
            asChild
          >
            <Link href="/login">
              Se connecter
              <MoveUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};
export default Header;
