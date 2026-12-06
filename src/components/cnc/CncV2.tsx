import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Box, Download, Loader2, Move3d } from "lucide-react";
import { cncV2 as data } from "@/data/cncV2";
import { Link, useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";
import { constrainedNetwork } from "./preload";
import type { PartsScene } from "./PartsScene";

type Status = "idle" | "loading" | "ready" | "failed";

/** canvas com a peça escolhida; a cena só baixa quando a seção chega perto da tela */
function Viewer({ part, label, size }: { part: string; label: string; size: string }) {
  const t = useT();
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<PartsScene | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  // rede fraca ou economia de dados: espera a pessoa pedir
  const [asked, setAsked] = useState(() => !constrainedNetwork());

  useEffect(() => {
    if (!asked || !wrap.current) return;
    let alive = true;
    let s: PartsScene | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setStatus("loading");
        import("./PartsScene")
          .then(async (m) => {
            if (!alive || !canvas.current) return;
            s = new m.PartsScene(canvas.current, { reducedMotion: !!reduced });
            await s.load();
            if (!alive) return s.dispose();
            scene.current = s;
            setStatus("ready");
          })
          .catch(() => alive && setStatus("failed"));
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(wrap.current);
    return () => {
      alive = false;
      io.disconnect();
      s?.dispose();
      scene.current = null;
    };
    // a preferência de movimento só vale na criação da cena
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asked]);

  useEffect(() => {
    if (status === "ready") scene.current?.show(part);
  }, [part, status]);

  return (
    <div ref={wrap} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-[radial-gradient(ellipse_at_50%_40%,hsl(var(--background))_0%,hsl(var(--surface))_75%)]">
      <canvas
        ref={canvas}
        className={cn("absolute inset-0 h-full w-full touch-none transition-opacity duration-500", status === "ready" ? "opacity-100" : "opacity-0")}
        aria-label={t(`Modelo 3D da peça ${label}. Arraste para girar.`, `3D model of the ${label} part. Drag to rotate.`)}
      />
      {status !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          {status === "failed" ? (
            <>
              <Box className="h-6 w-6" aria-hidden />
              <span className="px-6 text-center text-xs">{t("Não foi possível carregar o modelo 3D.", "Couldn't load the 3D model.")}</span>
            </>
          ) : !asked ? (
            <button
              type="button"
              onClick={() => setAsked(true)}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-4 font-mono text-[12.5px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Move3d className="h-4 w-4" aria-hidden />
              {t("Carregar as peças em 3D (230 KB)", "Load the parts in 3D (230 KB)")}
            </button>
          ) : (
            <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
          )}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
        <div className="rounded-md bg-background/85 px-3 py-2 backdrop-blur-sm">
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="font-mono text-[11.5px] text-muted-foreground">{size} mm</p>
        </div>
        {status === "ready" && (
          <p className="hidden items-center gap-1.5 rounded-md bg-background/85 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-sm sm:inline-flex">
            <Move3d className="h-3.5 w-3.5" aria-hidden />
            {t("arraste para girar", "drag to rotate")}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Seção "V2" da página da CNC: as peças novas em 3D, o que cada uma muda, os
 * arquivos e o software novo.
 */
export default function CncV2() {
  const v2 = useLocalized(data);
  const t = useT();
  const [sel, setSel] = useState(v2.parts[0].id);
  const part = v2.parts.find((p) => p.id === sel) ?? v2.parts[0];

  return (
    <section id="v2" className="scroll-mt-16 border-b border-border bg-background">
      <div className="rail py-16 md:py-20">
        <p className="eyebrow">{t("Versão 2", "Version 2")}</p>
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="font-display text-display-lg font-medium">CNC Plotter V2</h2>
          <p className="max-w-[56ch] leading-relaxed text-muted-foreground">{v2.lead}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <Viewer part={part.id} label={part.name} size={part.size} />
            <div role="group" aria-label={t("Peças novas", "New parts")} className="mt-4 flex flex-wrap gap-2">
              {v2.parts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p.id === sel}
                  onClick={() => setSel(p.id)}
                  className={cn(
                    "inline-flex h-9 items-center rounded-full border px-3.5 text-[12.5px] transition-colors",
                    p.id === sel
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/40 hover:text-primary",
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-6">
            <article className="rounded-lg border border-border bg-surface p-6" aria-live="polite">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                  {t("qtd.", "qty")} {part.qty}
                </span>
                <span className={cn("rounded border px-2 py-0.5", part.replaces ? "border-gold/30 bg-gold/10 text-gold" : "border-primary/30 bg-primary/10 text-primary")}>
                  {part.replaces ? `${t("substitui", "replaces")} ${part.replaces}` : t("peça nova", "new part")}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{part.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{part.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {part.files.map((f) => (
                  <a
                    key={f.href}
                    href={f.href}
                    download
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-[12px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    aria-label={`${t("Baixar", "Download")} ${f.href.split("/").pop()}`}
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden />
                    {f.label}
                  </a>
                ))}
              </div>
            </article>

            <div className="rounded-lg border border-border p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("Continuam da v1", "Carried over from v1")}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {v2.kept.map((k) => (
                  <li key={k} className="rounded-md bg-surface px-2.5 py-1 text-[13px] text-foreground">
                    {k}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
                {t("Os arquivos delas estão no guia, logo abaixo, no capítulo de impressão.", "Their files are in the guide below, in the printing chapter.")}
              </p>
            </div>

            <a
              href={v2.zip.href}
              download
              className="inline-flex min-h-[52px] items-center gap-3 rounded-md bg-primary px-4 py-2 text-primary-foreground shadow-soft-sm transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden />
              <span className="flex flex-col leading-tight">
                <span className="font-mono text-sm font-medium">{v2.zip.label}</span>
                <span className="text-[11.5px] opacity-80">{v2.zip.detail}</span>
              </span>
            </a>
          </div>
        </div>

        {/* entre a v1 e a v2: o software novo e as datas */}
        <div className="mt-14 grid gap-8 border-t border-border pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <div>
            <p className="font-mono text-[12px] text-gold">{t("software próprio", "its own software")}</p>
            <h3 className="font-display mt-2 text-2xl font-medium text-foreground">Plotter Studio</h3>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
              {t(
                "A v2 aposentou o LaserGRBL. O Plotter Studio, que eu escrevi para esta máquina, transforma imagem em traço, confere o G-code contra as regras dela e envia direto para o Arduino pelo navegador.",
                "V2 retired LaserGRBL. Plotter Studio, which I wrote for this machine, turns images into strokes, checks the G-code against the machine's rules and sends it straight to the Arduino from the browser.",
              )}
            </p>
            <Link
              to="/projeto/plotter-studio"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 font-mono text-[13px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              {t("Ver o Plotter Studio", "See Plotter Studio")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {v2.marcos.map((m, i) => (
              <li key={m.data} className="relative border-t border-foreground pt-4">
                <span className={cn("absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-foreground", i === v2.marcos.length - 1 ? "bg-primary" : "bg-background")} aria-hidden />
                <span className="font-mono text-[12px] text-gold">{m.data}</span>
                <p className="mt-2 text-[14.5px] leading-snug text-foreground">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
