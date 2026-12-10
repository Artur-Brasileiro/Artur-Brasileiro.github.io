import { lazy, Suspense, useLayoutEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronRight, Github, Maximize2, Rotate3d } from "lucide-react";
import { useLenisLock } from "@/components/motion/useLenisLock";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import SiteFooter from "@/components/SiteFooter";
import PolpadDownloads from "@/components/PolpadDownloads";
import { PhotoFrame, PhotoViewer, type PhotoInfo } from "@/components/guide/Photo";
import { Fold, FoldControls, FoldGroup, FoldHeading } from "@/components/project/Fold";
import { macropad as macropadData, type TimelineItem, type TimelineStatus } from "@/data/macropad";
import { tr, type Tx } from "@/i18n/core";
import { Link, useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

/*
 * Mesmo desenho da página da CNC: um topo curto e cinco seções que abrem e
 * fecham (Fold). As seis fases do projeto se repartem por assunto (placa,
 * case, firmware e app) e a linha do tempo junta todas no fim. Os modelos 3D
 * só baixam quando a seção deles abre.
 */
const ModelViewer = lazy(() => import("@/components/ModelViewer"));

/** a seção 01 começa aberta; as outras esperam a pessoa */
const INITIAL = ["visao-geral"];

const statusLabel: Record<TimelineStatus, Tx> = {
  completed: tr("concluído", "completed"),
  current: tr("em progresso", "in progress"),
  planned: tr("planejado", "planned"),
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** foto do projeto no visualizador das outras páginas; as do Polpad têm um tamanho só */
const foto = (src: string, title: string, ratio: string, caption = title): PhotoInfo => ({ n: "", title, caption, ratio, src, single: true });

const P = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn("max-w-[64ch] text-[15.5px] leading-relaxed text-muted-foreground", className)}>{children}</p>
);

const MacropadPage = () => {
  const t = useT();
  const macropad = useLocalized(macropadData);
  const s = macropad.secoes;
  const [pcb, fabricacao, montagem, caseFase, firmware, aberto] = macropad.timeline;

  useLayoutEffect(() => {
    // com âncora no endereço, quem rola é a seção dona dela
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  // o modelo 3D ampliado; a roda do mouse passa a dar zoom nele em vez de rolar a página
  const [model, setModel] = useState<string | null>(null);
  useLenisLock(!!model);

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
              <span className="font-medium text-foreground">{macropad.title}</span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <div className="flex items-center gap-4">
                  {/* o polvo visto de cima, com os braços girando como um encoder: o ícone do app */}
                  <img src={asset("macropadpage/polpad.svg")} alt="" width={64} height={64} className="h-12 w-12 shrink-0 md:h-16 md:w-16" />
                  <div className="min-w-0">
                    <h1 className="font-display text-display-xl font-medium leading-none">{macropad.title}</h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {t("antes", "formerly")} {macropad.formerly}
                    </p>
                  </div>
                </div>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">{macropad.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[12px]">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                    {macropad.status}
                  </span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{macropad.statusNote}</span>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-muted-foreground">{macropad.category}</span>
                </div>

                <PolpadDownloads className="mt-8" />

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <FoldControls />
                  <a
                    href={macropad.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    <Github className="h-4 w-4" aria-hidden />
                    {t("Código, placa e case no GitHub", "Code, PCB and case on GitHub")}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
              <PhotoFrame
                info={foto("macropadpage/polpad-pronto.webp", t("O Polpad pronto", "The finished Polpad"), "4/5", t("O Polpad pronto, na case impressa, com as teclas e o display.", "The finished Polpad, in its printed case, with the keys and the display."))}
                dir=""
                className="w-full max-w-[400px] justify-self-center lg:justify-self-end"
              />
            </div>
          </div>
        </header>

        <div className="rail pb-16 md:pb-24">
          <FoldHeading title={t("O projeto", "The project")} text={t("da placa ao app", "from the board to the app")} />

          <Fold id="visao-geral" n="01" {...s.visao}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
              <div className="space-y-5">
                {macropad.rationale.map((paragraph, i) => (
                  <P key={i}>{paragraph}</P>
                ))}
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("Ficha técnica", "Spec sheet")}</h4>
                <dl className="mt-4 border-t border-border">
                  {macropad.specs.map((spec) => (
                    <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-border py-3">
                      <dt className="shrink-0 font-mono text-[11.5px] uppercase tracking-wider text-muted-foreground">{spec.label}</dt>
                      <dd className="text-right text-[14.5px] font-medium text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Fold>

          <Fold id="placa" n="02" {...s.placa}>
            <Stack>
              <Fase item={pcb}>
                <Model url={pcb.modelUrl!} label={pcb.title} onExpand={setModel} />
              </Fase>
              <Fase item={fabricacao}>
                <div className="grid grid-cols-2 gap-4">
                  {fabricacao.images!.map((img, i) => (
                    <PhotoFrame key={img} info={foto(img, `${fabricacao.title} · ${i + 1}`, "3/4", fabricacao.description)} dir="" />
                  ))}
                </div>
              </Fase>
              <Fase item={montagem}>
                <PhotoFrame info={foto(montagem.image!, montagem.title, "4/3", montagem.description)} dir="" />
              </Fase>
            </Stack>
          </Fold>

          <Fold id="case" n="03" {...s.case}>
            <Stack>
              <Fase item={caseFase}>
                <Model url={caseFase.modelUrl!} label={caseFase.title} onExpand={setModel} />
              </Fase>
            </Stack>
          </Fold>

          <Fold id="app" n="04" {...s.app}>
            <Stack>
              <Fase item={firmware} />
              <Fase item={aberto}>
                <RepositoryCard repo={aberto.repository!} />
              </Fase>
            </Stack>
          </Fold>

          <Fold id="linha-do-tempo" n="05" {...s.linha}>
            <ol className="max-w-[760px] border-l border-foreground">
              {macropad.timeline.map((item, i) => (
                // a chave é a posição, não a data: "Fase 1" muda com o idioma
                <li key={i} className="relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-2.5 pl-5">
                  <span
                    className={cn(
                      "absolute -left-[5px] top-[17px] h-[9px] w-[9px] rounded-full border-2",
                      item.status === "completed" ? "border-foreground bg-foreground" : item.status === "current" ? "border-primary bg-primary" : "border-foreground bg-background",
                    )}
                    aria-hidden
                  />
                  <span className="font-mono text-[12px] leading-[1.9] text-gold">{item.date}</span>
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[15px] leading-snug text-foreground">{item.title}</span>
                    <span className={cn("font-mono text-[11px]", item.status === "current" ? "text-primary" : "text-muted-foreground")}>{t(statusLabel[item.status])}</span>
                  </span>
                </li>
              ))}
            </ol>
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

      <Dialog open={!!model} onOpenChange={(open) => !open && setModel(null)}>
        <DialogContent className="flex h-[90svh] w-[95vw] max-w-6xl flex-col gap-0 overflow-hidden border-border bg-background p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>{t("Modelo 3D", "3D model")}</DialogTitle>
            <DialogDescription>{t("Arraste para girar e use a roda do mouse para aproximar.", "Drag to rotate and use the mouse wheel to zoom.")}</DialogDescription>
          </DialogHeader>
          {model && (
            <div className="relative min-h-0 flex-1 bg-surface">
              <Suspense fallback={null}>
                <ModelViewer url={model} enableZoom />
              </Suspense>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <SiteFooter />
    </div>
  );
};

const Stack = ({ children }: { children: React.ReactNode }) => <div className="min-w-0 max-w-[1100px] space-y-12">{children}</div>;

/** uma fase do projeto: texto à esquerda e, se houver, a mídia à direita */
function Fase({ item, children }: { item: TimelineItem; children?: React.ReactNode }) {
  const t = useT();
  return (
    <article className="border-t border-border pt-10 first:border-t-0 first:pt-0">
      <div className={cn("grid gap-8", children && "lg:grid-cols-2 lg:items-start lg:gap-12")}>
        <div>
          <p className="font-mono text-[12px] text-gold">
            {item.date} · {t(statusLabel[item.status])}
          </p>
          <h4 className="font-display mt-1 text-xl font-medium text-foreground md:text-[22px]">{item.title}</h4>
          <P className="mt-4">{item.description}</P>
          {item.modelUrl && (
            <p className="mt-4 flex items-start gap-2 text-sm font-medium text-primary">
              <Rotate3d className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {item.modelHint ?? t("Expanda para girar o modelo em 3D.", "Expand to rotate the model in 3D.")}
            </p>
          )}
        </div>
        {children}
      </div>
    </article>
  );
}

/** modelo 3D na seção, sem zoom (para não prender a rolagem), com o botão de ampliar */
function Model({ url, label, onExpand }: { url: string; label: string; onExpand: (url: string) => void }) {
  const t = useT();
  return (
    <div className="group/media relative aspect-video min-w-0 overflow-hidden rounded-lg border border-border bg-surface">
      <ModelViewer url={url} enableZoom={false} />
      <button
        type="button"
        onClick={() => onExpand(url)}
        aria-label={`${t("Ampliar modelo 3D", "Enlarge 3D model")}: ${label}`}
        className="absolute right-2.5 top-2.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-md bg-background/90 text-foreground shadow-soft-sm transition-colors hover:text-primary"
      >
        <Maximize2 className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}

/**
 * Cartão do repositório: onde o código está sendo escrito, em aberto.
 * O cartão inteiro leva ao repositório (link esticado sobre ele); o download
 * da última versão é um segundo link, por cima, para não aninhar <a> em <a>.
 */
const RepositoryCard = ({ repo }: { repo: NonNullable<TimelineItem["repository"]> }) => {
  const t = useT();
  return (
    // min-w-0: o cartão é item de grid, e sem isso o nome comprido do repositório
    // alargava a coluna para além da tela do celular
    <div className="group/repo relative min-w-0 rounded-lg border border-border bg-background p-6 shadow-soft-sm transition-colors hover:border-primary/40">
      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={t(`Abrir o repositório ${repo.name} no GitHub`, `Open the ${repo.name} repository on GitHub`)}
      />
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface">
            <Github className="h-5 w-5 text-foreground" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("Repositório no GitHub", "GitHub repository")}</p>
            <p className="font-mono text-sm font-medium text-foreground [overflow-wrap:anywhere] group-hover/repo:text-primary">{repo.name}</p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover/repo:text-primary" aria-hidden />
      </div>
      {repo.credit && <p className="mt-3 text-xs font-medium text-foreground">{repo.credit}</p>}
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{repo.description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {repo.stack.map((tech) => (
            <span key={tech} className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-xs text-foreground">
              {tech}
            </span>
          ))}
        </div>
        {repo.releaseUrl && <PolpadDownloads compact />}
      </div>
    </div>
  );
};

export default MacropadPage;
