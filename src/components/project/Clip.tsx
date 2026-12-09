/**
 * Vídeo curto de projeto: só o pôster até alguém tocar.
 *
 * Nada do vídeo é baixado antes do clique (preload="none"). Os arquivos vêm
 * em WebM/VP9 e MP4/H.264: o navegador pega o primeiro que souber tocar. Com
 * `audio`, o vídeo toca com som (o clique de tocar é o gesto que o navegador
 * exige); sem, o arquivo nem tem faixa de áudio e o player fica mudo. Um
 * vídeo por vez: tocar outro pausa o anterior, e sair da tela (ou fechar a
 * seção) pausa.
 */
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useT } from "@/i18n/react";
import { cn } from "@/lib/utils";

export type ClipInfo = {
  /** caminho sem extensão: <base>.mp4, <base>.webm, <base>-poster.webp */
  base: string;
  /** existe a versão WebM (só quando ela sai menor que a MP4) */
  webm?: boolean;
  /** o arquivo tem som e ele vale a pena (sem isto, o vídeo sai mudo) */
  audio?: boolean;
  /** largura / altura, como "9/16" */
  ratio: string;
  duration: string;
  title: string;
  caption: string;
};

let playing: HTMLVideoElement | null = null;

/** `ratio` troca o recorte (o vídeo é cortado ao meio com object-cover) */
export function Clip({ clip, ratio, className, frameClassName }: { clip: ClipInfo; ratio?: string; className?: string; frameClassName?: string }) {
  const t = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  /* fora da tela (ou com a seção fechada), pausa */
  useEffect(() => {
    const v = ref.current;
    if (!v || !started) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [started]);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    if (playing && playing !== v) playing.pause();
    playing = v;
    setStarted(true);
    void v.play().catch(() => {});
  };

  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className={cn("relative overflow-hidden rounded-lg border border-border bg-surface", frameClassName)}
        style={{ aspectRatio: (ratio ?? clip.ratio).replace("/", " / ") }}
      >
        <video
          ref={ref}
          className="h-full w-full object-cover"
          poster={`${clip.base}-poster.webp`}
          preload="none"
          muted={!clip.audio}
          playsInline
          controls={started}
          onPlay={(e) => {
            if (playing && playing !== e.currentTarget) playing.pause();
            playing = e.currentTarget;
          }}
          aria-label={clip.title}
        >
          {clip.webm && <source src={`${clip.base}.webm`} type="video/webm" />}
          <source src={`${clip.base}.mp4`} type="video/mp4" />
        </video>
        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            aria-label={`${t("Tocar o vídeo", "Play the video")}: ${clip.title} (${clip.duration})`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-background/95 text-foreground shadow-soft-md transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden />
            </span>
            <span className="absolute left-2.5 top-2.5 rounded-[5px] bg-background/90 px-2 py-0.5 font-mono text-[11px] tracking-[0.04em] text-foreground">
              {t("vídeo", "video")} · {clip.duration}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2.5 text-[13px] leading-snug text-muted-foreground">
        <span className="font-medium text-foreground">{clip.title}.</span> {clip.caption}
      </figcaption>
    </figure>
  );
}
