// /frontend/src/app/page.tsx
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="container relative flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center text-center mt-12">
      <Image
        src="/makers.svg"
        alt="Makers Logo"
        width={120}
        height={120}
        className="mb-8"
      />
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mt-4">
        Bienvenido a Makers Tech
      </h1>
      <p className="max-w-[700px] text-lg text-muted-foreground mt-4">
        La tecnología que necesitas, al alcance de un clic. Explora nuestro
        catálogo y deja que nuestro asistente de IA te ayude a encontrar el
        producto perfecto para ti.
      </p>
      <div className="mt-16">
        <Link href="/products">
          <Button size="lg">Explorar Productos</Button>
        </Link>
      </div>

      <section
        id="contacto"
        aria-label="Contacto"
        className="w-full scroll-mt-24 mt-32" // evita que el header tape el ancla
      >
        <div className="mx-auto mt-16 w-full max-w-4xl rounded-2xl border bg-background/60 backdrop-blur p-6 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-left">
            ¿Hablamos?
          </h2>
          <p className="mt-2 text-left text-muted-foreground">
            Escríbenos y te ayudamos con cotizaciones, disponibilidad y
            recomendaciones personalizadas.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-4 text-left">
              <div className="text-sm font-semibold">Correo</div>
              <a
                href="mailto:ventas@makers.tech"
                className="mt-1 block text-primary underline-offset-4 hover:underline"
              >
                ventas@makers.tech
              </a>
            </div>

            <div className="rounded-xl border p-4 text-left">
              <div className="text-sm font-semibold">Teléfono</div>
              <a
                href="tel:+573001112233"
                className="mt-1 block text-primary underline-offset-4 hover:underline"
              >
                +57 300 111 2233
              </a>
              <div className="mt-1 text-xs text-muted-foreground">
                Lun–Vie, 9:00–18:00
              </div>
            </div>

            <div className="rounded-xl border p-4 text-left">
              <div className="text-sm font-semibold">WhatsApp</div>
              <a
                href="https://wa.me/573001112233"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center text-primary underline-offset-4 hover:underline"
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="mailto:ventas@makers.tech">
              <Button>Enviar correo</Button>
            </Link>
            <Link href="https://wa.me/573001112233" target="_blank">
              <Button variant="outline">WhatsApp</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
