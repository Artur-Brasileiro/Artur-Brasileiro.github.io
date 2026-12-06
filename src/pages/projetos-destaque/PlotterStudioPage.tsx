import { useLayoutEffect } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink, Github, Play } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getLenis } from "@/components/motion/SmoothScroll";
import SiteFooter from "@/components/SiteFooter";
import { Photo, PhotoViewer } from "@/components/guide/Photo";
import {
  PLOTTER_STUDIO_REPO,
  PLOTTER_STUDIO_SIM,
  SHOTS_PLOTTER_STUDIO,
  plotterStudio as data,
} from "@/data/plotterStudio";
import { Link, useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

/** capturas de tela: quase a largura toda no desktop */
const WIDE = "(min-width: 1024px) 60vw, 100vw";

/** rola até uma seção pelo Lenis; sem ele, a âncora nativa resolve */
function jump(e: React.MouseEvent, id: string) {
  const el = document.getElementById(id);
  const lenis = getLenis();
  if (!el || !lenis) return;
  e.preventDefault();
  lenis.scrollTo(el);
}

function Specs({ className }: { className?: string }) {
  const ps = useLocalized(data);
  const t = useT();
  return (
    <div className={cn("rounded-lg border border-border bg-background p-6", className)}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("Ficha", "At a glance")}</h2>
      <dl className="mt-5 divide-y divide-border">
        {ps.specs.map((spec) => (
          <div key={spec.label} className="flex items-baseline justify-between gap-6 py-3 first:pt-0 last:pb-0">
            <dt className="shrink-0 text-xs uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
            <dd className="text-right text-sm font-medium text-foreground">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PlotterStudioPage = () => {
  const ps = useLocalized(data);
  const t = useT();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-14">
      {/* Cabeçalho */}
      <div className="border-b border-border bg-surface">
        <div className="rail py-10 md:py-16">
          <nav aria-label={t("Trilha de navegação", "Breadcrumb")} className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
              {t("Início", "Home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            <Link to="/programacao" className="text-muted-foreground transition-colors hover:text-primary">
              {t("Programação", "Software")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            <span className="font-medium text-foreground">{ps.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">{ps.category}</span>
                <span className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" aria-hidden />
                  {ps.status}
                </span>
                <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">{ps.statusNote}</span>
              </div>

              <h1 className="font-display mt-5 text-display-xl font-medium">{ps.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{ps.summary}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={PLOTTER_STUDIO_SIM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 font-mono text-[13px] font-medium text-primary-foreground shadow-soft-sm transition-colors hover:bg-primary-hover"
                >
                  <Play className="h-4 w-4" aria-hidden />
                  {t("Abrir o programa", "Open the program")}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <a
                  href="#passos"
                  onClick={(e) => jump(e, "passos")}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 font-mono text-[13px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {t("Como funciona ↓", "How it works ↓")}
                </a>
                <a
                  href={PLOTTER_STUDIO_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 font-mono text-[13px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <Link
                  to="/projeto/cnc-plotter"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 font-mono text-[13px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {t("A máquina", "The machine")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
              <p className="mt-4 max-w-[60ch] text-[13.5px] leading-relaxed text-muted-foreground">
                {t(
                  "O link abre o programa com uma máquina de mentira (um GRBL simulado): dá para trazer um desenho, conferir e plotar sem ter a CNC. O envio pela serial pede Chrome ou Edge no computador.",
                  "The link opens the program with a make-believe machine (a simulated GRBL): you can bring in a drawing, check it and plot it without the CNC. Sending over serial needs Chrome or Edge on a computer.",
                )}
              </p>
            </div>

            <Specs className="hidden lg:block" />
          </div>
        </div>
      </div>

      {/* Os três passos */}
      <section id="passos" className="scroll-mt-16 border-b border-border bg-background">
        <div className="rail py-16 md:py-20">
          <p className="eyebrow">{t("Na tela", "On screen")}</p>
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="font-display text-display-lg font-medium">{t("Três passos", "Three steps")}</h2>
            <p className="max-w-[52ch] leading-relaxed text-muted-foreground">
              {t(
                "Desenho, Conferir e Plotar, numerados no alto do painel. Toque numa captura para ampliar.",
                "Drawing, Check and Plot, numbered at the top of the panel. Tap a screenshot to enlarge it.",
              )}
            </p>
          </div>
          <div className="mt-12 space-y-14 md:space-y-20">
            {ps.steps.map((s, i) => (
              <div key={s.n} className="grid items-center gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
                <Photo info={s.photo} dir={SHOTS_PLOTTER_STUDIO} sizes={WIDE} className={cn(i % 2 === 1 && "lg:order-2")} />
                <div className={cn(i % 2 === 1 && "lg:order-1")}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground font-mono text-sm text-foreground">{s.n}</span>
                  <h3 className="mt-4 text-2xl font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface lg:hidden">
        <div className="rail py-12">
          <Specs />
        </div>
      </section>

      {/* Imagem → traço */}
      <section className="border-b border-border bg-surface">
        <div className="rail py-16 md:py-20">
          <p className="eyebrow">{t("Vetorizador", "Vectorizer")}</p>
          <h2 className="font-display mt-5 text-display-lg font-medium">{t("De imagem a traço de caneta", "From image to pen stroke")}</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
            <Photo info={ps.trace.photo} dir={SHOTS_PLOTTER_STUDIO} sizes={WIDE} />
            <div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{ps.trace.text}</p>
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {ps.trace.modes.map((m) => (
                  <div key={m.name} className="py-3.5">
                    <dt className="font-mono text-[12.5px] text-gold">{m.name}</dt>
                    <dd className="mt-1 text-[14.5px] leading-relaxed text-foreground">{m.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* As regras da máquina */}
      <section className="border-b border-border bg-background">
        <div className="rail py-16 md:py-20">
          <p className="eyebrow">{t("Regras de G-code", "G-code rules")}</p>
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="font-display text-display-lg font-medium">{t("Feito para esta máquina", "Made for this machine")}</h2>
            <p className="max-w-[52ch] leading-relaxed text-muted-foreground">
              {t(
                "Um programa genérico manda o desenho do jeito que vier. Este sabe onde a máquina sofre, porque cada regra saiu de um teste nela.",
                "A generic program sends the drawing however it comes. This one knows where the machine struggles, because every rule came from a test on it.",
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {ps.rules.map((r, i) => (
              <Reveal key={r.ref} delay={0.05 * i}>
                <article className="h-full rounded-lg border border-border bg-surface p-6">
                  <span className="font-mono text-[12px] text-gold">{r.ref}</span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{r.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 md:grid-cols-4">
            {ps.numbers.map((n) => (
              <div key={n.label}>
                <dt className="sr-only">{n.label}</dt>
                <dd className="font-display text-3xl font-medium tabular-nums text-foreground">{n.value}</dd>
                <p className="mt-1 text-[14px] leading-snug text-muted-foreground">{n.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="border-b border-border bg-surface">
        <div className="rail py-16 md:py-20">
          <p className="eyebrow">{t("Histórico", "History")}</p>
          <h2 className="font-display mt-5 text-display-lg font-medium">{t("Três semanas", "Three weeks")}</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {ps.marcos.map((m, i) => (
              <li key={m.data} className="relative border-t border-foreground pt-4">
                <span
                  className={cn("absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-foreground", i === ps.marcos.length - 1 ? "bg-primary" : "bg-surface")}
                  aria-hidden
                />
                <span className="font-mono text-[12px] text-gold">{m.data}</span>
                <h3 className="mt-2 font-semibold text-foreground">{m.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ol>
          <Link
            to="/projeto/cnc-plotter"
            className="group mt-14 flex items-center gap-4 rounded-lg border border-border bg-background p-5 shadow-soft-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-soft-md"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground">{t("A máquina que ele comanda", "The machine it drives")}</span>
              <span className="mt-0.5 block text-sm font-semibold text-foreground">
                {t("CNC Plotter: a máquina em 3D, as peças da v2 e o guia para montar a sua", "CNC Plotter: the machine in 3D, the v2 parts and the guide to build your own")}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
          </Link>
        </div>
        <PhotoViewer />
      </section>

      <div className="bg-background">
        <div className="rail py-8">
          <Link to="/programacao" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            {t("Voltar para os projetos de programação", "Back to software projects")}
          </Link>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default PlotterStudioPage;
