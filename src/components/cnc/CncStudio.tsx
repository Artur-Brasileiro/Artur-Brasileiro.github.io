/**
 * Seção "Plotter Studio" da página da CNC: o software que eu escrevi para a
 * máquina, em resumo (os três passos da tela, com as capturas) e os caminhos
 * para a página completa, o app e o código. Os textos vêm de
 * src/data/plotterStudio.ts, os mesmos da página do Plotter Studio.
 */
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { PhotoFrame } from "@/components/guide/Photo";
import { PLOTTER_STUDIO_APP, PLOTTER_STUDIO_REPO, SHOTS_PLOTTER_STUDIO, plotterStudio } from "@/data/plotterStudio";
import { Link, useLocalized, useT } from "@/i18n/react";

/** três capturas lado a lado no desktop: cada uma ocupa ~1/3 da coluna */
const THIRD = "(max-width: 768px) 100vw, 380px";

export default function CncStudio() {
  const ps = useLocalized(plotterStudio);
  const t = useT();
  const btn =
    "inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-4 font-mono text-[13px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary";

  return (
    <div>
      <p className="max-w-[64ch] text-[15.5px] leading-relaxed text-muted-foreground">{ps.summary}</p>

      <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
        {ps.steps.map((s) => (
          <li key={s.n} className="min-w-0">
            <PhotoFrame info={s.photo} dir={SHOTS_PLOTTER_STUDIO} sizes={THIRD} />
            <p className="mt-4 font-mono text-[12px] text-gold">
              {t("passo", "step")} {s.n}
            </p>
            <h4 className="mt-1 text-lg font-semibold text-foreground">{s.title}</h4>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-6 md:grid-cols-4">
        {ps.numbers.map((n) => (
          <div key={n.label}>
            <dt className="sr-only">{n.label}</dt>
            <dd className="font-display text-2xl font-medium tabular-nums text-foreground">{n.value}</dd>
            <p className="mt-1 text-[14px] leading-snug text-muted-foreground">{n.label}</p>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/projeto/plotter-studio"
          className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 font-mono text-[13px] font-medium text-primary-foreground shadow-soft-sm transition-colors hover:bg-primary-hover"
        >
          {t("Página completa do Plotter Studio", "Full Plotter Studio page")}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <a href={PLOTTER_STUDIO_APP} target="_blank" rel="noreferrer" className={btn}>
          {t("Abrir o app", "Open the app")}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
        <a href={PLOTTER_STUDIO_REPO} target="_blank" rel="noreferrer" className={btn}>
          <Github className="h-4 w-4" aria-hidden />
          {t("Código no GitHub", "Code on GitHub")}
        </a>
      </div>
    </div>
  );
}
