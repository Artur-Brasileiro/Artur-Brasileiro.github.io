/**
 * Página de projeto em seções que abrem e fecham.
 *
 * Cada seção mostra só o número, o título e uma linha dizendo o que tem
 * dentro; o conteúdo só é montado na primeira vez que ela abre (o 3D e o guia
 * não pesam na abertura da página) e continua montado depois de fechar, só
 * escondido, para não perder o estado.
 *
 * Endereços com âncora abrem a seção certa: o próprio id (#simulador) ou um
 * id que mora dentro dela (`anchors`, como os capítulos antigos do guia:
 * #ligacoes abre o esquema elétrico e rola até ele).
 *
 * Feito para servir às outras páginas de projeto do mesmo jeito.
 */
import { createContext, Suspense, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { scrollToEl } from "@/components/guide/nav";
import { getLenis } from "@/components/motion/SmoothScroll";
import { useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

type Group = {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  setAll: (open: boolean) => void;
  register: (id: string, anchors: string[]) => () => void;
};

const Ctx = createContext<Group | null>(null);

function useGroup() {
  const g = useContext(Ctx);
  if (!g) throw new Error("Fold fora de um FoldGroup");
  return g;
}

/** espera um elemento aparecer (o conteúdo da seção é lazy) por até ~3 s */
function whenEl(id: string): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    const t0 = performance.now();
    const look = () => {
      const el = document.getElementById(id);
      if (el || performance.now() - t0 > 3000) resolve(el);
      else requestAnimationFrame(look);
    };
    look();
  });
}

const hashId = () => decodeURIComponent(window.location.hash.slice(1));

export function FoldGroup({ initial = [], children }: { initial?: string[]; children: ReactNode }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(initial));
  // ordem das seções e as âncoras de cada uma, preenchidas pelas próprias seções ao montar
  const folds = useRef(new Map<string, string[]>());

  const register = useCallback((id: string, anchors: string[]) => {
    folds.current.set(id, anchors);
    return () => void folds.current.delete(id);
  }, []);

  /* âncora no endereço: abre a seção dona dela e rola até o alvo */
  useEffect(() => {
    const go = () => {
      const target = hashId();
      if (!target) return;
      let owner: string | undefined;
      for (const [id, anchors] of folds.current) if (id === target || anchors.includes(target)) owner = id;
      if (!owner) {
        // um alvo fora das seções (o título de um bloco, por exemplo): só rola
        const el = document.getElementById(target);
        if (el) scrollToEl(el);
        return;
      }
      const id = owner;
      setOpen((s) => (s.has(id) ? s : new Set(s).add(id)));
      void whenEl(target).then((el) => el && scrollToEl(el));
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  // abrir ou fechar muda a altura da página, e o Lenis guarda a altura antiga
  useEffect(() => {
    getLenis()?.resize();
  }, [open]);

  const value = useMemo<Group>(
    () => ({
      isOpen: (id) => open.has(id),
      toggle: (id) =>
        setOpen((s) => {
          const n = new Set(s);
          if (n.has(id)) n.delete(id);
          else n.add(id);
          // o endereço acompanha a seção aberta, para dar para mandar o link
          const url = window.location.pathname + window.location.search;
          if (n.has(id)) window.history.replaceState(window.history.state, "", `${url}#${id}`);
          else if (hashId() === id) window.history.replaceState(window.history.state, "", url);
          return n;
        }),
      setAll: (v) => setOpen(v ? new Set(folds.current.keys()) : new Set()),
      register,
    }),
    [open, register],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** "abrir todas · fechar todas" */
export function FoldControls({ className }: { className?: string }) {
  const g = useGroup();
  const t = useT();
  const btn =
    "inline-flex h-9 items-center rounded-md border border-border bg-background px-3 font-mono text-[12px] text-foreground transition-colors hover:border-primary/40 hover:text-primary";
  return (
    <div className={cn("flex gap-2", className)}>
      <button type="button" className={btn} onClick={() => g.setAll(true)}>
        {t("abrir todas", "open all")}
      </button>
      <button type="button" className={btn} onClick={() => g.setAll(false)}>
        {t("fechar todas", "close all")}
      </button>
    </div>
  );
}

/** título de um bloco de seções ("O projeto", "Monte a sua") */
export function FoldHeading({ id, title, text, aside }: { id?: string; title: string; text?: string; aside?: ReactNode }) {
  return (
    <div id={id} className="flex flex-col gap-3 border-b border-foreground pb-3 pt-12 sm:flex-row sm:items-end sm:justify-between md:pt-16">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 className="font-mono text-[13px] font-medium uppercase tracking-[0.14em] text-foreground">{title}</h2>
        {text && <p className="text-[14px] text-muted-foreground">{text}</p>}
      </div>
      {aside}
    </div>
  );
}

const Loading = () => {
  const t = useT();
  return <p className="py-10 font-mono text-[12px] text-muted-foreground">{t("carregando…", "loading…")}</p>;
};

export function Fold({
  id,
  n,
  title,
  desc,
  meta,
  anchors = [],
  full,
  children,
}: {
  id: string;
  n: string;
  title: string;
  /** uma linha: o que a pessoa vai achar ao abrir */
  desc: string;
  /** à direita, no desktop: "4 vídeos · 6 fotos", "3D · interativo" */
  meta?: string;
  anchors?: string[];
  /** conteúdo na largura toda (o simulador), sem o recuo do número */
  full?: boolean;
  children: ReactNode;
}) {
  const g = useGroup();
  const open = g.isOpen(id);
  // monta na primeira abertura e não desmonta mais
  const [seen, setSeen] = useState(open);
  if (open && !seen) setSeen(true);

  const key = anchors.join(" ");
  useLayoutEffect(() => g.register(id, key ? key.split(" ") : []), [g.register, id, key]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id={id} className="border-b border-border">
      <h3>
        <button
          type="button"
          id={`${id}-h`}
          aria-expanded={open}
          aria-controls={`${id}-p`}
          onClick={() => g.toggle(id)}
          className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-start gap-x-3 py-5 text-left md:grid-cols-[4rem_minmax(0,1fr)_14rem_2rem] md:items-center md:py-6"
        >
          <span className="font-mono text-[13px] leading-[2] text-gold md:leading-normal">{n}</span>
          <span className="min-w-0">
            <span className="font-display block text-[20px] font-medium leading-tight tracking-[-0.01em] text-foreground underline-offset-[5px] group-hover:underline md:text-[24px]">
              {title}
            </span>
            <span className="mt-1 block text-[14.5px] leading-snug text-muted-foreground">{desc}</span>
          </span>
          <span className="hidden text-right font-mono text-[11.5px] text-muted-foreground md:block">{meta}</span>
          <span
            aria-hidden
            className={cn(
              "relative mt-1 h-8 w-8 justify-self-end rounded-full border transition-colors md:mt-0",
              open ? "border-foreground bg-foreground" : "border-border bg-background group-hover:border-foreground",
            )}
          >
            <span className={cn("absolute inset-0 m-auto h-[1.5px] w-3", open ? "bg-background" : "bg-foreground")} />
            <span className={cn("absolute inset-0 m-auto h-[1.5px] w-3 transition-transform duration-200", open ? "rotate-0 bg-background" : "rotate-90 bg-foreground")} />
          </span>
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} hidden={!open} className={cn("pb-12 md:pb-16", !full && "md:pl-[4.75rem]")}>
        {seen && <Suspense fallback={<Loading />}>{children}</Suspense>}
      </div>
    </section>
  );
}
