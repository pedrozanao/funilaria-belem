// Ícones de traço fino, desenhados para o site (24x24, sem preenchimento).
const desenhos = {
  pistola: (
    <>
      <rect x="2.5" y="8" width="11" height="4" rx="1.2" />
      <path d="M13.5 10h4.5M7 8V4.5h4V8M8.5 12 7.2 19.5h3l1.3-7.5" />
      <circle cx="20.5" cy="7.5" r=".6" />
      <circle cx="21.6" cy="10" r=".6" />
      <circle cx="20.5" cy="12.5" r=".6" />
    </>
  ),
  chave: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  gota: (
    <>
      <path d="M12 2.8c-3.3 4.2-6 7.6-6 10.8a6 6 0 0 0 12 0c0-3.2-2.7-6.6-6-10.8z" />
      <path d="M9 14.5a3 3 0 0 0 2.5 2.5" />
    </>
  ),
  brilho: (
    <>
      <path d="M11 3.5 12.7 9l5.3 1.7-5.3 1.8L11 18l-1.7-5.5L4 10.7 9.3 9z" />
      <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    </>
  ),
  escudo: (
    <>
      <path d="M12 3 19 6v5.2c0 4.4-2.9 8.1-7 9.8-4.1-1.7-7-5.4-7-9.8V6z" />
      <path d="m9 12 2 2 4-4.2" />
    </>
  ),
  carro: (
    <>
      <path d="M2.5 15.5V13l1.7-3.6A2 2 0 0 1 6 8.3h8.2a2 2 0 0 1 1.5.7l3 3.5 1.7.4a1.5 1.5 0 0 1 1.1 1.5v1.1" />
      <path d="M5.5 12.3h12.4M10.5 8.3v4M9.2 15.5h5.6" />
      <circle cx="7" cy="15.8" r="1.9" />
      <circle cx="16.6" cy="15.8" r="1.9" />
    </>
  ),
  martelo: (
    <>
      <path d="m13.5 4.5 6 6-2 2-6-6z" />
      <path d="m12.5 8.5-8.2 8.2a1.4 1.4 0 0 0 2 2l8.2-8.2" />
    </>
  ),
  louro: (
    <>
      <path d="M9.5 20.5C5.3 18.6 3.3 13.6 5 8.2M14.5 20.5c4.2-1.9 6.2-6.9 4.5-12.3" />
      <path d="M5.6 16c-1.6.1-2.7-.8-3.3-2 1.6-.1 2.8.6 3.3 2zM4.4 12.3c-1.5-.3-2.3-1.3-2.6-2.6 1.5.3 2.4 1.1 2.6 2.6zM4.6 8.8c-1.1-.9-1.5-2.1-1.3-3.4 1.2.7 1.7 1.8 1.3 3.4z" />
      <path d="M18.4 16c1.6.1 2.7-.8 3.3-2-1.6-.1-2.8.6-3.3 2zM19.6 12.3c1.5-.3 2.3-1.3 2.6-2.6-1.5.3-2.4 1.1-2.6 2.6zM19.4 8.8c1.1-.9 1.5-2.1 1.3-3.4-1.2.7-1.7 1.8-1.3 3.4z" />
    </>
  ),
  seta: <path d="M4 12h15m-5-5 5 5-5 5" />,
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  estrela: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" />,
} as const;

export type NomeIcone = keyof typeof desenhos;

export function Icone({ nome, className, espessura = 1.2 }: { nome: NomeIcone; className?: string; espessura?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={espessura}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {desenhos[nome]}
    </svg>
  );
}

// Ícone que flutua em um anel fino e acompanha a rolagem da página.
// velocidade: quanto ele se desloca em relação à seção (0.1 lento, 0.4 rápido; negativo sobe).
export function Flutuante({
  nome,
  velocidade = 0.2,
  tamanho = 72,
  className = "",
}: {
  nome: NomeIcone;
  velocidade?: number;
  tamanho?: number;
  className?: string;
}) {
  return (
    <span data-flutua={velocidade} className={"flutua absolute " + className} aria-hidden="true">
      <span className="flutua-boia anel" style={{ width: tamanho, height: tamanho }}>
        <Icone nome={nome} className="h-[44%] w-[44%]" espessura={1} />
      </span>
    </span>
  );
}
