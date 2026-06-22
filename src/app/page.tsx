import { siteConfig } from "@/constants/site";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="flex flex-col items-center gap-4 max-w-2xl">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Em construção
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="text-xl text-muted-foreground">{siteConfig.tagline}</p>
        <p className="text-sm text-muted-foreground mt-4">
          {siteConfig.description}
        </p>
      </div>
    </div>
  );
}
