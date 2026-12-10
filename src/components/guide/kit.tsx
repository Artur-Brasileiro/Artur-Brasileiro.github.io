/**
 * Peças dos guias de construção ("Monte o seu"): parágrafo, tabela que vira
 * cartão no celular, avisos, código, números grandes e passos. Usadas pelo
 * guia do pêndulo e pelo da CNC.
 *
 * Os textos dos guias moram em src/data como strings simples; fmt.tsx entende
 * `código` e **destaque** neles.
 */
import type { ReactNode } from "react";
import { AlertTriangle, Check, Lightbulb } from "lucide-react";
import { useT } from "@/i18n/react";
import { cn } from "@/lib/utils";
import { fmt } from "./fmt";

export type Row = string[];

/* ------------------------------------------------------------------ texto */

/* ------------------------------------------------------------------ peças */

export const P = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("max-w-[74ch] text-[15px] leading-relaxed text-muted-foreground", className)}>{fmt(children)}</p>
);

export const H4 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h4 className={cn("text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground", className)}>{children}</h4>
);

/** tabela simples; no celular cada linha vira um cartão, com o rótulo de cada coluna */
export function Table({ head, rows, cell }: { head: string[]; rows: Row[]; cell?: (row: Row, i: number) => ReactNode }) {
  const show = (row: Row, i: number) => (cell ? cell(row, i) : fmt(row[i]));
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-background">
      <ul className="divide-y divide-border sm:hidden">
        {rows.map((row) => (
          <li key={row[0]} className="px-4 py-3">
            <p className="text-[14.5px] font-medium text-foreground">{show(row, 0)}</p>
            <dl className="mt-1.5 space-y-1">
              {head.slice(1).map((h, j) =>
                row[j + 1] ? (
                  <div key={h} className="flex gap-2 text-[13.5px] leading-relaxed">
                    <dt className="shrink-0 text-[11px] uppercase leading-[1.9] tracking-wider text-muted-foreground/80">{h}</dt>
                    <dd className="min-w-0 text-muted-foreground">{show(row, j + 1)}</dd>
                  </div>
                ) : null,
              )}
            </dl>
          </li>
        ))}
      </ul>
      <table className="hidden w-full text-left text-sm sm:table">
        <thead>
          <tr className="border-b border-border bg-surface">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              {head.map((_, i) => (
                <td key={i} className={cn("px-4 py-3 leading-relaxed", i === 0 ? "font-medium text-foreground" : "text-muted-foreground")}>
                  {show(row, i)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Callout({ tone, title, children }: { tone: "warn" | "tip"; title: string; children: ReactNode }) {
  const Icon = tone === "warn" ? AlertTriangle : Lightbulb;
  return (
    <div className={cn("flex gap-3 rounded-lg border p-4", tone === "warn" ? "border-gold/40 bg-gold/[0.07]" : "border-border bg-background")}>
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "warn" ? "text-gold" : "text-primary")} aria-hidden />
      <div className="min-w-0 text-[14.5px] leading-relaxed">
        <p className="font-semibold text-foreground">{title}</p>
        <div className="mt-1 text-muted-foreground">{fmt(children)}</div>
      </div>
    </div>
  );
}

export const Code = ({ children, label }: { children: string; label?: string }) => (
  <figure className="overflow-hidden rounded-lg border border-border bg-[hsl(220_13%_10%)]">
    {label && <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-white/50">{label}</figcaption>}
    <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-white/85">
      <code>{children}</code>
    </pre>
  </figure>
);

/** números grandes com legenda */
export const Figures = ({ items, className }: { items: { v: string; k: string }[]; className?: string }) => (
  <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4", className)}>
    {items.map((it) => (
      <div key={it.k} className="border-t border-foreground pt-3">
        <dt className="sr-only">{it.k}</dt>
        <dd className="font-display text-2xl font-medium tabular-nums text-foreground">{it.v}</dd>
        <p className="mt-1 text-[13.5px] leading-snug text-muted-foreground">{it.k}</p>
      </div>
    ))}
  </dl>
);

export function FileLink({ file, className, children }: { file: { href: string }; className?: string; children: ReactNode }) {
  return (
    <a
      href={file.href}
      download
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
    >
      {children}
    </a>
  );
}

export const Steps = ({ items, start = 1 }: { items: ReactNode[]; start?: number }) => (
  <ol className="space-y-4">
    {items.map((s, i) => (
      <li key={i} className="flex gap-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-[12px] text-foreground">
          {i + start}
        </span>
        <div className="min-w-0 pt-0.5 text-[15px] leading-relaxed text-muted-foreground">{fmt(s)}</div>
      </li>
    ))}
  </ol>
);

export const Bullets = ({ items, icon: Icon = Check }: { items: ReactNode[]; icon?: typeof Check }) => (
  <ul className="space-y-2.5">
    {items.map((s, i) => (
      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
        <Icon className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="min-w-0">{fmt(s)}</span>
      </li>
    ))}
  </ul>
);
