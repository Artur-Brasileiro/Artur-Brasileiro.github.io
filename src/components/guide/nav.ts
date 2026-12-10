/**
 * Rolagem dos guias e das páginas de projeto: rolar até um ponto, corrigindo o
 * pouso.
 */
import { getLenis } from "@/components/motion/SmoothScroll";

/**
 * Rola até um elemento pelo Lenis (que já desconta o scroll-padding-top do
 * html: 96 px, a barra e um respiro). Os capítulos longe da tela têm altura
 * estimada (content-visibility) até aparecerem, então o alvo anda durante a
 * viagem: ao chegar, se não pousou no lugar, corrige (até 3 vezes).
 */
export function scrollToEl(el: HTMLElement, tries = 4, duration?: number) {
  const lenis = getLenis();
  if (!lenis) {
    el.scrollIntoView();
    return;
  }
  // o Lenis guarda a altura da página; se o guia acabou de entrar, ela mudou e o limite dele está velho
  lenis.resize();
  lenis.scrollTo(el, {
    duration,
    onComplete: () =>
      requestAnimationFrame(() => {
        const off = el.getBoundingClientRect().top - 96;
        if (Math.abs(off) > 4 && tries > 0) scrollToEl(el, tries - 1, 0.35);
      }),
  });
}
