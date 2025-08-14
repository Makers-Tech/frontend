// /frontend/src/components/header.tsx
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header
      className="
        sticky top-0 z-50 border-b
        bg-background/80 backdrop-blur-md
        supports-[backdrop-filter]:bg-background/60
        shadow-sm
      "
    >
      <div
        className="
          container mx-auto
          h-16 md:h-20
          px-4 sm:px-6 lg:px-8
          flex items-center
        "
      >
        {/* Brand */}
        <Link
          href="/"
          className="
            -ml-1 md:-ml-2
            inline-flex items-center gap-2 md:gap-3
            rounded-md px-2 py-1
            hover:bg-accent hover:text-accent-foreground
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
            transition
          "
          aria-label="Inicio Makers Tech"
        >
          <Image
            src="/makers.svg"
            alt="Makers Logo"
            width={40}
            height={40}
            priority
            className="align-middle"
          />
          <span className="font-bold leading-none tracking-tight">
            Makers Tech
          </span>
        </Link>

        {/* Nav */}
        <nav
          className="ml-auto flex items-center gap-1 sm:gap-2 md:gap-4"
          aria-label="Principal"
        >
          <Link
            href="/products"
            className="
              rounded-md px-3 py-2 text-sm font-medium
              text-muted-foreground hover:text-primary hover:bg-accent
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
              transition
            "
          >
            Productos
          </Link>

          <Link
            href="/dashboard"
            className="
              rounded-md px-3 py-2 text-sm font-medium
              text-muted-foreground hover:text-primary hover:bg-accent
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
              transition
            "
          >
            Dashboard
          </Link>

          <Button className="hidden sm:inline-flex ml-1 md:ml-2" size="sm">
            <Link href={{ pathname: "/", hash: "contacto" }}>Contacto</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
