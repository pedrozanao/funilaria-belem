"use client";

import { useEffect } from "react";

// Movimento da página: ícones que acompanham a rolagem, aparição suave dos títulos,
// linha do tempo das etapas e fechamento do menu no celular. Sem bibliotecas.
export default function Movimento() {
  useEffect(() => {
    const raiz = document.documentElement;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fecha o menu do celular ao tocar em um link.
    const menu = document.querySelector<HTMLDetailsElement>("details[data-menu]");
    const fechar = (e: Event) => {
      if ((e.target as HTMLElement).closest("a") && menu) menu.open = false;
    };
    menu?.addEventListener("click", fechar);

    // Barra do WhatsApp no celular: depois da capa, escondida quando o rodapé (com o mesmo botão) aparece.
    const barra = document.querySelector<HTMLElement>("[data-barra]");
    const rodape = document.querySelector("footer");
    const atualizarBarra = () => {
      if (!barra) return;
      const fim = rodape ? rodape.getBoundingClientRect().top < innerHeight : false;
      barra.classList.toggle("mostrar", scrollY > innerHeight * 0.8 && !fim);
    };
    atualizarBarra();
    addEventListener("scroll", atualizarBarra, { passive: true });

    if (calmo)
      return () => {
        menu?.removeEventListener("click", fechar);
        removeEventListener("scroll", atualizarBarra);
      };

    // Aparição: o que já está na tela fica visível antes de esconder o resto (sem piscar).
    const alvos = [...document.querySelectorAll<HTMLElement>("[data-revela]")];
    const vh0 = innerHeight;
    for (const el of alvos) if (el.getBoundingClientRect().top < vh0 * 0.95) el.classList.add("visivel");
    raiz.classList.add("revela-pronto");
    const io = new IntersectionObserver(
      (itens) => {
        for (const i of itens)
          if (i.isIntersecting) {
            i.target.classList.add("visivel");
            io.unobserve(i.target);
          }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of alvos) if (!el.classList.contains("visivel")) io.observe(el);

    const flutuantes = [...document.querySelectorAll<HTMLElement>("[data-flutua]")].map((el) => ({
      el,
      base: (el.closest("section, footer, header") ?? el.parentElement) as HTMLElement,
      v: parseFloat(el.dataset.flutua ?? "0.2"),
    }));
    const trilhas = [...document.querySelectorAll<HTMLElement>("[data-trilha]")];
    for (const t of trilhas) t.setAttribute("data-ligada", "");

    let pedido = 0;
    const quadro = () => {
      pedido = 0;
      const vh = innerHeight;
      for (const { el, base, v } of flutuantes) {
        const r = base.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.setProperty("--fy", (-d * v).toFixed(1) + "px");
        el.style.setProperty("--fr", (d * v * 0.04).toFixed(2) + "deg");
      }
      for (const t of trilhas) {
        const r = t.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
        t.style.setProperty("--progresso", p.toFixed(3));
        for (const e of t.querySelectorAll<HTMLElement>(".etapa"))
          e.classList.toggle("ativa", e.getBoundingClientRect().top < vh * 0.62);
      }
    };
    const pedir = () => {
      if (!pedido) pedido = requestAnimationFrame(quadro);
    };
    quadro();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    return () => {
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
      menu?.removeEventListener("click", fechar);
      removeEventListener("scroll", atualizarBarra);
      io.disconnect();
      cancelAnimationFrame(pedido);
    };
  }, []);
  return null;
}
