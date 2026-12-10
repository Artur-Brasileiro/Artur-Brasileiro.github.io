/**
 * "Monte o seu": o guia de construção do pêndulo, repartido nas seções da
 * página (material, montagem, eletrônica, testes, medições, ligar), mais as
 * lições.
 *
 * Tudo num pedaço só, carregado quando a primeira dessas seções abre. O
 * conteúdo mora em src/data/penduloGuia.ts; os arquivos para baixar, em
 * /projetos/pendulo/arquivos/.
 */
import { Box, Check, Download, FileCode2, ShieldCheck, Terminal } from "lucide-react";
import { Bullets, Callout, Code, Figures, FileLink, H4, P, Steps, Table } from "@/components/guide/kit";
import PenduloFiacao from "./PenduloFiacao";
import { guia as guiaData, sketchHref } from "@/data/penduloGuia";
import { useLocalized, useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

/** um bloco dentro de uma seção que junta dois capítulos antigos; o id é a âncora antiga */
function Sub({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="border-t border-border pt-10 first:border-t-0 first:pt-0">
      <h4 id={`${id}-t`} className="font-display text-xl font-medium text-foreground md:text-[22px]">
        {title}
      </h4>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

const Stack = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("min-w-0 max-w-[1100px] space-y-6", className)}>{children}</div>
);

function useGuia() {
  // todo tr() do guia vira texto do idioma da página (e muda junto na troca)
  const guia = useLocalized(guiaData);
  return { t: useT(), guia, c: guia.capitulos };
}

/** 07 · material e peças impressas */
export function Materiais() {
  const { t, guia, c } = useGuia();
  const { material, impressao, downloads } = guia;
  return (
    <Stack className="space-y-12">
      <div className="space-y-4">
        <P>{guia.intro}</P>
        <div className="flex flex-wrap gap-2">
          {downloads.outros.map((d) => (
            <FileLink key={d.href} file={d} className="h-9 px-3 text-xs">
              {d.href.endsWith(".stl") ? <Box className="h-3.5 w-3.5" aria-hidden /> : <FileCode2 className="h-3.5 w-3.5" aria-hidden />}
              <span className="font-mono">{d.label}</span>
            </FileLink>
          ))}
        </div>
      </div>

      <Sub {...c[0]}>
        <div className="grid gap-4 md:grid-cols-2">
          {material.grupos.map((g) => (
            <div key={g.title} className={cn("rounded-lg border border-border bg-background p-5", g.wide && "md:col-span-2")}>
              <H4>{g.title}</H4>
              <ul className={cn("mt-4 grid gap-x-8 gap-y-3", g.wide && "md:grid-cols-2")}>
                {g.itens.map(([item, nota]) => (
                  <li key={item} className="text-[14.5px] leading-snug">
                    <span className="text-foreground">{item}</span>
                    {nota && <span className="block text-[13px] text-muted-foreground">{nota}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <P>{material.nota}</P>
      </Sub>

      <Sub {...c[1]}>
        <P>{impressao.resumo}</P>
        <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-border bg-background sm:grid-cols-3">
          {impressao.destaques.map((d) => (
            <div key={d.k} className="border-b border-r border-border p-4 [&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-child(3n)]:border-r-0 sm:[&:nth-last-child(-n+3)]:border-b-0 max-sm:[&:nth-child(2n)]:border-r-0">
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{d.k}</dt>
              <dd className="mt-1 font-mono text-[15px] text-foreground">{d.v}</dd>
            </div>
          ))}
        </dl>
        <Callout tone="warn" title={t("Sem suporte", "No supports")}>
          {impressao.aviso}
        </Callout>
        <Table
          head={[t("Peça", "Part"), t("Qtd", "Qty"), t("Preench.", "Infill"), t("Posição e observação", "Orientation and notes"), "STL"]}
          rows={impressao.pecas}
          cell={(row, i) =>
            i === 0 ? (
              <span className="font-mono text-[13px]">{row[0]}</span>
            ) : i === 4 ? (
              <a
                href={impressao.stlBase + row[4]}
                download
                className="-my-2 inline-flex min-h-[40px] items-center gap-1.5 py-2 pr-2 text-foreground underline-offset-4 hover:text-primary hover:underline"
                aria-label={t(`Baixar ${row[4]}`, `Download ${row[4]}`)}
              >
                <Box className="h-3.5 w-3.5" aria-hidden />
                .stl
              </a>
            ) : (
              row[i]
            )
          }
        />
        <P className="text-[13.5px]">{impressao.stlNota}</P>
        <Callout tone="tip" title={t("Uma peça de teste antes da grande", "A test piece before the big one")}>
          {impressao.dicaTeste}
        </Callout>
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <div>
            <H4>{t("Depois de imprimir, confira", "After printing, check")}</H4>
            <div className="mt-4">
              <Bullets items={impressao.conferir} />
            </div>
          </div>
          <div>
            <H4>{t("Problemas comuns", "Common problems")}</H4>
            <dl className="mt-4 divide-y divide-border">
              {impressao.problemas.map(([p, s]) => (
                <div key={p} className="py-2.5 first:pt-0">
                  <dt className="text-[14px] font-medium text-foreground">{p}</dt>
                  <dd className="text-[14px] leading-relaxed text-muted-foreground">{s}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Sub>
    </Stack>
  );
}

/** 08 · a mecânica */
export function Montagem() {
  const { t, guia } = useGuia();
  const { montagem } = guia;
  return (
    <Stack>
      <P>{montagem.referencia}</P>
      <Figures items={montagem.medidas} />
      <div>
        <H4>{t("Ordem de montagem", "Assembly order")}</H4>
        <div className="mt-5">
          <Steps items={montagem.passos} />
        </div>
      </div>
      <Callout tone="tip" title={t("Polia metálica", "Metal pulley")}>
        {montagem.polia}
      </Callout>
    </Stack>
  );
}

/** 09 · a fiação */
export function Eletronica() {
  const { t, guia } = useGuia();
  const { eletronica } = guia;
  return (
    <Stack>
      <P>{eletronica.resumo}</P>
      <PenduloFiacao />
      <Table head={[t("Aconteceu comigo", "What happened to me"), t("O que era", "What it was")]} rows={eletronica.problemas} />
    </Stack>
  );
}

/** 10 · os sketches de teste */
export function Testes() {
  const { t, guia } = useGuia();
  const { testes } = guia;
  return (
    <Stack>
      <P>{testes.resumo}</P>
      <ol className="grid gap-4 md:grid-cols-2">
        {testes.sketches.map((s) => (
          <li key={s.file} className="flex flex-col rounded-lg border border-border bg-background p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[12px] text-gold">{t(`teste ${s.n}`, `test ${s.n}`)}</span>
              <FileLink file={{ href: sketchHref(s.file) }} className="h-8 px-2.5 text-[12px]">
                <Download className="h-3.5 w-3.5" aria-hidden />
                <span className="font-mono">{s.file}</span>
              </FileLink>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-foreground">{s.what}</p>
            <p className="mt-auto flex gap-2 pt-4 text-[13.5px] leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>
                <span className="font-medium text-foreground">{t("Deu certo se: ", "It worked if: ")}</span>
                {s.ok}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </Stack>
  );
}

/** 11 · medir a haste e calcular os ganhos */
export function Medicoes() {
  const { t, guia } = useGuia();
  const { medicoes } = guia;
  return (
    <Stack>
      <P>{medicoes.historia}</P>
      <Code label={t("medir_pendulo · Monitor Serial", "medir_pendulo · Serial Monitor")}>{medicoes.log}</Code>
      <P>{medicoes.conclusao}</P>
      <Figures items={medicoes.numeros} />
      <div className="rounded-lg border border-border bg-background p-5">
        <H4>{t("O modelo, em uma linha", "The model, in one line")}</H4>
        <p className="mt-4 overflow-x-auto whitespace-nowrap font-mono text-[15px] text-foreground md:text-base">{medicoes.equacao}</p>
        <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{medicoes.equacaoNota}</p>
      </div>
      <div>
        <H4>{t("Se a sua haste for diferente", "If your rod is different")}</H4>
        <P className="mt-3">{medicoes.suaHaste}</P>
      </div>
      <Code label="terminal">{medicoes.comandos}</Code>
      <div className="flex flex-wrap gap-2">
        {medicoes.scripts.map((s) => (
          <FileLink key={s.href} file={s} className="min-h-[44px] px-3 py-1.5">
            <Terminal className="h-4 w-4 shrink-0" aria-hidden />
            <span className="flex flex-col leading-tight">
              <span className="font-mono text-[12.5px]">{s.label}</span>
              <span className="text-[11.5px] text-muted-foreground">{s.detail}</span>
            </span>
          </FileLink>
        ))}
      </div>
      <div>
        <H4>{t("Antes de ligar o motor com a haste, no computador", "On the computer, before running the motor with the rod")}</H4>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {medicoes.resultados.map((r) => (
            <div key={r.k} className="rounded-lg border border-border bg-background p-4">
              <dt className="sr-only">{r.k}</dt>
              <dd className="font-display text-2xl font-medium tabular-nums text-foreground">{r.v}</dd>
              <p className="mt-1 text-[13.5px] leading-snug text-muted-foreground">{r.k}</p>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[13px] text-muted-foreground">{medicoes.resultadosNota}</p>
      </div>
    </Stack>
  );
}

/** 12 · gravar o firmware e ligar */
export function Ligar() {
  const { t, guia } = useGuia();
  const { ligar } = guia;
  return (
    <Stack>
      <Steps items={ligar.passos} />
      <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
        {ligar.sequencia.map((s) => (
          <li key={s.title} className="bg-background p-4">
            <span className="font-mono text-[12px] text-gold">{s.t}</span>
            <p className="mt-1 font-semibold text-foreground">{s.title}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <H4>{t("O que protege o aparelho", "What protects the rig")}</H4>
          <div className="mt-4">
            <Bullets items={ligar.seguranca} icon={ShieldCheck} />
          </div>
        </div>
        <div>
          <H4>{t("USB e Monitor Serial", "USB and Serial Monitor")}</H4>
          <div className="mt-4">
            <Bullets items={ligar.serial} />
          </div>
        </div>
      </div>
      <div>
        <H4>{t("Ajustes no topo do código", "Settings at the top of the code")}</H4>
        <div className="mt-4 space-y-4">
          <Code label="pendulo_controle.ino">{ligar.codigo}</Code>
          <Table
            head={[t("Ajuste", "Setting"), t("Valor", "Value"), t("Para que serve", "What it does")]}
            rows={ligar.ajustes}
            cell={(row, i) => (i < 2 ? <span className={cn("font-mono text-[13px]", i === 1 && "text-foreground")}>{row[i]}</span> : row[i])}
          />
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div>
          <H4>{t("Se a subida não pegar", "If the swing-up doesn't catch")}</H4>
          <div className="mt-4">
            <Table head={[t("Sintoma", "Symptom"), t("Ajuste", "Adjustment")]} rows={ligar.subida} />
          </div>
        </div>
        <div>
          <H4>{t("Se o equilíbrio der problema", "If balancing goes wrong")}</H4>
          <div className="mt-4">
            <Table head={[t("Sintoma", "Symptom"), t("O que fazer", "What to do")]} rows={ligar.equilibrio} />
          </div>
        </div>
      </div>
    </Stack>
  );
}

/** 06 · o que aprendi */
export function Licoes() {
  const guia = useLocalized(guiaData);
  return (
    <ol className="grid max-w-[1100px] gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
      {guia.licoes.map((l, i) => (
        <li key={l.title} className="border-t border-foreground pt-4">
          <span className="font-mono text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</span>
          <h4 className="mt-2 font-semibold text-foreground">{l.title}</h4>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{l.text}</p>
        </li>
      ))}
    </ol>
  );
}
