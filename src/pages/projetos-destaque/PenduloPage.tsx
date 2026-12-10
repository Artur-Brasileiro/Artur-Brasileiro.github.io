import { lazy, useEffect, useLayoutEffect } from "react";
import { ArrowLeft, ArrowUpRight, ChevronRight, Download, Github } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import { Photo, PhotoViewer } from "@/components/guide/Photo";
import { Clip } from "@/components/project/Clip";
import { Fold, FoldControls, FoldGroup, FoldHeading } from "@/components/project/Fold";
import { preloadPendulo } from "@/components/pendulo/preload";
import { congresso as congressoData, FOTOS_PENDULO, pendulo as penduloData } from "@/data/pendulo";
import { Link, useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

/*
 * Mesmo desenho da página da CNC: um topo curto e treze seções que abrem e
 * fecham (Fold). O que pesa só baixa quando a seção dele abre: o simulador 3D
 * e o guia (um pedaço só, para as seis seções do "Monte o seu" e as lições).
 */
const PenduloSimulator = lazy(() => import("@/components/pendulo/PenduloSimulator"));
const guide = () => import("@/components/pendulo/BuildGuide");
const Licoes = lazy(() => guide().then((m) => ({ default: m.Licoes })));
const Materiais = lazy(() => guide().then((m) => ({ default: m.Materiais })));
const Montagem = lazy(() => guide().then((m) => ({ default: m.Montagem })));
const Eletronica = lazy(() => guide().then((m) => ({ default: m.Eletronica })));
const Testes = lazy(() => guide().then((m) => ({ default: m.Testes })));
const Medicoes = lazy(() => guide().then((m) => ({ default: m.Medicoes })));
const Ligar = lazy(() => guide().then((m) => ({ default: m.Ligar })));

/** a seção 01 começa aberta; as outras esperam a pessoa */
const INITIAL = ["visao-geral"];

const REPO = "https://github.com/Artur-Brasileiro/pendulo-invertido";

const P = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn("max-w-[64ch] text-[15.5px] leading-relaxed text-muted-foreground", className)}>{children}</p>
);

const PenduloPage = () => {
  const pendulo = useLocalized(penduloData);
  const congresso = useLocalized(congressoData);
  const t = useT();
  const s = pendulo.secoes;

  useLayoutEffect(() => {
    // com âncora no endereço, quem rola é a seção dona dela
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  // o 3D começa a baixar no ócio, para o simulador abrir na hora quando alguém pedir
  useEffect(() => {
    const id = window.requestIdleCallback ? window.requestIdleCallback(preloadPendulo, { timeout: 5000 }) : window.setTimeout(preloadPendulo, 3000);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id));
  }, []);

  return (
    <div className="min-h-screen bg-background pt-14">
      <PhotoViewer />
      <FoldGroup initial={INITIAL}>
        {/* Topo */}
        <header className="border-b border-border bg-surface">
          <div className="rail py-10 md:py-14">
            <nav aria-label={t("Trilha de navegação", "Breadcrumb")} className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
                {t("Início", "Home")}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              <Link to="/hardware" className="text-muted-foreground transition-colors hover:text-primary">
                Hardware
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              <span className="font-medium text-foreground">{pendulo.title}</span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <h1 className="font-display text-display-xl font-medium">{pendulo.title}</h1>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">{pendulo.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[12px]">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                    {pendulo.status}
                  </span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{pendulo.statusNote}</span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{pendulo.category}</span>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <FoldControls />
                  <a
                    href={REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    <Github className="h-4 w-4" aria-hidden />
                    {t("Código e arquivos no GitHub", "Code and files on GitHub")}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
              <Clip clip={pendulo.clip} className="w-full max-w-[340px] justify-self-center lg:justify-self-end" />
            </div>
          </div>
        </header>

        <div className="rail pb-16 md:pb-24">
          <FoldHeading title={t("O projeto", "The project")} text={t("para conhecer o aparelho", "to get to know the rig")} />

          <Fold id="visao-geral" n="01" {...s.visao}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
              <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-6">
                {pendulo.numbers.map((n) => (
                  <div key={n.label}>
                    <dt className="sr-only">{n.label}</dt>
                    <dd className="font-display text-2xl font-medium tabular-nums text-foreground md:text-3xl">{n.value}</dd>
                    <p className="mt-1 text-[14px] leading-snug text-muted-foreground">{n.label}</p>
                  </div>
                ))}
              </dl>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("Ficha técnica", "Spec sheet")}</h4>
                <dl className="mt-4 border-t border-border">
                  {pendulo.specs.map((spec) => (
                    <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-border py-3">
                      <dt className="shrink-0 font-mono text-[11.5px] uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
                      <dd className="text-right text-[14.5px] font-medium text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Fold>

          <Fold id="simulador" n="02" {...s.simulador} full>
            <P className="md:pl-[4.75rem]">
              {t(
                "O modelo do CAD, peça por peça, com a física da haste e o controle do Arduino rodando a 200 Hz. Pegue a haste com o mouse e empurre, ou",
                "The CAD model, part by part, with the rod's physics and the Arduino controller running at 200 Hz. Grab the rod with your mouse and push it, or",
              )}{" "}
              <b className="font-medium text-foreground">{t("desligue o controle", "turn off the controller")}</b>{" "}
              {t("para ver o que ele está segurando.", "to see what it's holding up.")}
            </P>
            {/* no celular o simulador vai de borda a borda: cada pixel de largura é modelo */}
            <div className="-mx-6 mt-8 sm:mx-0">
              <PenduloSimulator />
            </div>
          </Fold>

          <Fold id="fotos" n="03" {...s.fotos}>
            <div className="grid max-w-[1100px] gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {pendulo.fotos.map((f) => (
                <Photo key={f.n} info={f} dir={FOTOS_PENDULO} />
              ))}
            </div>
          </Fold>

          <Fold id="controle" n="04" {...s.controle}>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {pendulo.modes.map((m) => (
                <article key={m.ref} className="border-t border-foreground pt-4">
                  <span className="font-mono text-[12px] text-gold">{m.ref}</span>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">{m.title}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.text}</p>
                </article>
              ))}
            </div>
          </Fold>

          <Fold id="processo" n="05" {...s.processo}>
            <ol className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
              {pendulo.pipeline.map((p) => (
                <li key={p.n} className="border-t border-foreground pt-4">
                  <span className="font-mono text-[12px] text-gold">{p.n}</span>
                  <h4 className="mt-2 font-semibold text-foreground">{p.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                </li>
              ))}
            </ol>
          </Fold>

          <Fold id="congresso" n="06" {...s.congresso}>
            <div className="grid max-w-[1100px] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
              <P>{congresso.texto}</P>
              <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
                {congresso.fotos.map((f) => (
                  <Photo key={f.n} info={f} dir={FOTOS_PENDULO} />
                ))}
              </div>
            </div>
          </Fold>

          <Fold id="licoes" n="07" {...s.licoes}>
            <Licoes />
          </Fold>

          <FoldHeading
            id="monte-o-seu"
            title={t("Monte o seu", "Build your own")}
            text={t("guia de construção, na ordem em que eu fiz", "build guide, in the order I built it")}
            aside={
              <a
                href={pendulo.pacote.href}
                download
                title={pendulo.pacote.detail}
                className="inline-flex h-9 items-center gap-2 self-start rounded-md border border-border bg-background px-3 font-mono text-[12px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                {pendulo.pacote.label}
              </a>
            }
          />

          <Fold id="materiais" n="08" {...s.material} anchors={["material", "impressao"]}>
            <Materiais />
          </Fold>
          <Fold id="montagem" n="09" {...s.montagem}>
            <Montagem />
          </Fold>
          <Fold id="eletronica" n="10" {...s.eletronica}>
            <Eletronica />
          </Fold>
          <Fold id="testes" n="11" {...s.testes}>
            <Testes />
          </Fold>
          <Fold id="medicoes" n="12" {...s.medicoes}>
            <Medicoes />
          </Fold>
          <Fold id="ligar" n="13" {...s.ligar}>
            <Ligar />
          </Fold>
        </div>
      </FoldGroup>

      <div className="border-t border-border bg-background">
        <div className="rail py-8">
          <Link to="/" state={{ targetId: "projetos" }} className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            {t("Voltar para projetos", "Back to projects")}
          </Link>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default PenduloPage;
