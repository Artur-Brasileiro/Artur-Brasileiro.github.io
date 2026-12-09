import { lazy, useEffect, useLayoutEffect } from "react";
import { ArrowLeft, ChevronRight, Download } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import { PhotoFrame, PhotoViewer } from "@/components/guide/Photo";
import { HALF } from "@/components/guide/photos";
import { Clip } from "@/components/project/Clip";
import { Fold, FoldControls, FoldGroup, FoldHeading } from "@/components/project/Fold";
import { preloadCnc } from "@/components/cnc/preload";
import { cnc as cncData } from "@/data/cnc";
import { cncV2 } from "@/data/cncV2";
import { Link, useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

/*
 * A página é um topo curto e treze seções que abrem e fecham (Fold). O que
 * pesa só baixa quando a seção dele abre: o simulador 3D, o visualizador da
 * v2 e o guia (um pedaço só, para as seis seções do "Monte a sua", os
 * desenhos e as lições).
 */
const CncSimulator = lazy(() => import("@/components/cnc/CncSimulator"));
const CncV2 = lazy(() => import("@/components/cnc/CncV2"));
const CncStudio = lazy(() => import("@/components/cnc/CncStudio"));
const guide = () => import("@/components/cnc/CncGuide");
const Resultados = lazy(() => guide().then((m) => ({ default: m.Resultados })));
const Licoes = lazy(() => guide().then((m) => ({ default: m.Licoes })));
const Materiais = lazy(() => guide().then((m) => ({ default: m.Materiais })));
const Montagem = lazy(() => guide().then((m) => ({ default: m.Montagem })));
const Eletrica = lazy(() => guide().then((m) => ({ default: m.Eletrica })));
const Configuracao = lazy(() => guide().then((m) => ({ default: m.Configuracao })));
const Uso = lazy(() => guide().then((m) => ({ default: m.Uso })));
const Solucao = lazy(() => guide().then((m) => ({ default: m.Solucao })));

/** a seção 01 começa aberta; as outras esperam a pessoa */
const INITIAL = ["visao-geral"];

const P = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn("max-w-[64ch] text-[15.5px] leading-relaxed text-muted-foreground", className)}>{children}</p>
);

function Timeline({ title, items }: { title: string; items: { data: string; text: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-xl font-medium text-foreground md:text-[22px]">{title}</h4>
      <ol className="mt-5 border-l border-foreground">
        {items.map((m, i) => (
          <li key={m.data} className="relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-2.5 pl-5">
            <span
              className={cn("absolute -left-[5px] top-[17px] h-[9px] w-[9px] rounded-full border-2 border-foreground", i === items.length - 1 ? "bg-primary" : "bg-background")}
              aria-hidden
            />
            <span className="font-mono text-[12px] leading-[1.9] text-gold">{m.data}</span>
            <span className="text-[15px] leading-snug text-foreground">{m.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const CncPage = () => {
  const cnc = useLocalized(cncData);
  const v2 = useLocalized(cncV2);
  const t = useT();
  const s = cnc.secoes;
  const [hero, ...clips] = cnc.clips;

  useLayoutEffect(() => {
    // com âncora no endereço, quem rola é a seção dona dela
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  // o 3D começa a baixar no ócio, para o simulador abrir na hora quando alguém pedir
  useEffect(() => {
    const id = window.requestIdleCallback ? window.requestIdleCallback(preloadCnc, { timeout: 5000 }) : window.setTimeout(preloadCnc, 3000);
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
              <span className="font-medium text-foreground">{cnc.title}</span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <h1 className="font-display text-display-xl font-medium">{cnc.title}</h1>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">{cnc.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[12px]">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                    {cnc.status}
                  </span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{cnc.statusNote}</span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{cnc.category}</span>
                </div>
                <FoldControls className="mt-8" />
              </div>
              <Clip clip={hero} ratio="4/5" className="w-full max-w-[440px] lg:justify-self-end" />
            </div>
          </div>
        </header>

        <div className="rail pb-16 md:pb-24">
          <FoldHeading title={t("O projeto", "The project")} text={t("para conhecer a máquina", "to get to know the machine")} />

          <Fold id="visao-geral" n="01" {...s.visao}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
              <div>
                <P>{cnc.overview}</P>
                <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-6">
                  {cnc.numbers.map((n) => (
                    <div key={n.label}>
                      <dt className="sr-only">{n.label}</dt>
                      <dd className="font-display text-2xl font-medium tabular-nums text-foreground md:text-3xl">{n.value}</dd>
                      <p className="mt-1 text-[14px] leading-snug text-muted-foreground">{n.label}</p>
                    </div>
                  ))}
                </dl>
              </div>
              <PhotoFrame
                info={{
                  n: "",
                  title: t("A máquina inteira", "The whole machine"),
                  caption: t("A máquina montada na mesa de pinus, com uma folha no lugar.", "The machine assembled on the pine table, with a sheet in place."),
                  ratio: "4/3",
                  pos: "50% 80%",
                  src: "maquina-inteira.webp",
                }}
                dir="/projetos/cnc/fotos"
                sizes={HALF}
              />
            </div>
            <div className="mt-10">
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("Ficha técnica", "Spec sheet")}</h4>
              <dl className="mt-4 grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
                {cnc.specs.map((spec) => (
                  <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-border py-3">
                    <dt className="shrink-0 font-mono text-[11.5px] uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
                    <dd className="text-right text-[14.5px] font-medium text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Fold>

          <Fold id="desenhos" n="02" {...s.desenhos} anchors={["resultados"]}>
            {/* vídeos em pé: no celular uma faixa que anda de lado; no desktop uma grade estreita, para não passarem da altura da tela */}
            <div
              className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:max-w-[900px] sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0"
              data-lenis-prevent-horizontal=""
            >
              {clips.map((c) => (
                <Clip key={c.base} clip={c} className="w-[68%] shrink-0 snap-start sm:w-auto" />
              ))}
            </div>
            <div className="mt-14 border-t border-border pt-10">
              <Resultados />
            </div>
          </Fold>

          <Fold id="simulador" n="03" {...s.simulador} full>
            <P className="md:pl-[4.75rem]">
              {t("Este é o modelo de verdade da v1, peça por peça. Ela desenha sozinha; na aba ", "This is the real v1 model, part by part. It draws on its own; in the ")}
              <b className="font-medium text-foreground">{t("Escrever", "Write")}</b>
              {t(", digite uma frase e ela escreve no papel.", " tab, type a phrase and it writes it on the paper.")}
            </P>
            {/* no celular o simulador vai de borda a borda: cada pixel de largura é modelo */}
            <div className="-mx-6 mt-8 sm:mx-0">
              <CncSimulator />
            </div>
          </Fold>

          <Fold id="mecanica" n="04" {...s.mecanica}>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {cnc.mechanics.map((m) => (
                <article key={m.ref} className="border-t border-foreground pt-4">
                  <span className="font-mono text-[12px] text-gold">{t(`eixo ${m.ref}`, `${m.ref} axis`)}</span>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">{m.title}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.text}</p>
                </article>
              ))}
            </div>
          </Fold>

          <Fold id="v2" n="05" {...s.v2}>
            <CncV2 />
          </Fold>

          <Fold id="plotter-studio" n="06" {...s.studio}>
            <CncStudio />
          </Fold>

          <Fold id="diario" n="07" {...s.diario} anchors={["licoes"]}>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
              <Timeline title={t("v1 · a semana em que ela ficou pronta", "v1 · the week it came together")} items={cnc.marcos} />
              <Timeline title={t("Da v1 à v2", "From v1 to v2")} items={v2.marcos} />
            </div>
            <div className="mt-14 border-t border-border pt-10">
              <Licoes />
            </div>
          </Fold>

          <FoldHeading
            id="monte-a-sua"
            title={t("Monte a sua", "Build your own")}
            text={t("guia de construção, na ordem da montagem", "build guide, in assembly order")}
            aside={
              <a
                href={cnc.pacote.href}
                download
                className="inline-flex h-9 items-center gap-2 self-start rounded-md border border-border bg-background px-3 font-mono text-[12px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                {cnc.pacote.label}
              </a>
            }
          />

          <Fold id="materiais" n="08" {...s.material} anchors={["material", "impressao"]}>
            <Materiais />
          </Fold>
          <Fold id="montagem" n="09" {...s.montagem} anchors={["visao", "mesa", "correias", "carro"]}>
            <Montagem />
          </Fold>
          <Fold id="eletrica" n="10" {...s.eletrica} anchors={["fins", "ligacoes"]}>
            <Eletrica />
          </Fold>
          <Fold id="configuracao" n="11" {...s.firmware} anchors={["firmware", "calibracao"]}>
            <Configuracao />
          </Fold>
          <Fold id="uso" n="12" {...s.uso} anchors={["rotina", "traco", "gcode"]}>
            <Uso />
          </Fold>
          <Fold id="solucao" n="13" {...s.problemas} anchors={["problemas", "arquivos"]}>
            <Solucao />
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

export default CncPage;
