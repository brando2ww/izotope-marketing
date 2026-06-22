import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/constants/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <span className="font-bold text-lg">{siteConfig.name}</span>
            <p className="text-sm text-muted-foreground max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-semibold text-sm">Navegação</span>
            <nav className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-semibold text-sm">Contato</span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © {currentYear} {siteConfig.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
