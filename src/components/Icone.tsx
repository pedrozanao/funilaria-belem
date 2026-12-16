// Ícones da oficina (24x24, traço firme). Alguns têm partes animadas pelas classes anim-*.
const desenhos = {
  martelo: (
    <>
      <g className="anim-martelo">
        <path d="m13 3.5 7.5 7.5-2.6 2.6-7.5-7.5z" />
        <path d="M11.9 7.9 3.6 16.2a1.6 1.6 0 0 0 2.2 2.2l8.3-8.3" />
      </g>
      <path className="anim-impacto" d="M20.5 16.2l2 .9M18.6 18.6l1 1.9M21.9 13.4l1.6-.5" />
    </>
  ),
  pistola: (
    <>
      <rect x="2.5" y="7" width="11" height="4.5" rx="1.2" />
      <path d="M6.5 7V3.5H11V7M13.5 9.25H17M8 11.5l-1.3 8h3.2l1.2-8" />
      <circle className="anim-jato" cx="19.3" cy="9.25" r=".9" fill="currentColor" stroke="none" />
      <circle className="anim-jato" cx="19.3" cy="9.25" r=".9" fill="currentColor" stroke="none" />
      <circle className="anim-jato" cx="19.3" cy="9.25" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  brilho: (
    <>
      <path className="anim-brilho" d="M11 3l1.9 5.6 5.6 1.9-5.6 1.9L11 18l-1.9-5.6-5.6-1.9 5.6-1.9z" />
      <path className="anim-brilho-2" d="M19 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  gota: (
    <g className="anim-gota">
      <path d="M12 2.5c-3.4 4.4-6.2 7.9-6.2 11.2a6.2 6.2 0 0 0 12.4 0c0-3.3-2.8-6.8-6.2-11.2z" />
      <path d="M9 14.5a3 3 0 0 0 2.5 2.6" />
    </g>
  ),
  escudo: (
    <>
      <path d="M12 2.8 19.5 6v5.4c0 4.6-3.1 8.5-7.5 10.3-4.4-1.8-7.5-5.7-7.5-10.3V6z" />
      <path className="anim-check" d="m8.8 12.2 2.3 2.3 4.3-4.6" />
    </>
  ),
  chave: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  cartao: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19M6 15h4" />
    </>
  ),
  louro: (
    <>
      <path d="M9.5 20.5C5.3 18.6 3.3 13.6 5 8.2M14.5 20.5c4.2-1.9 6.2-6.9 4.5-12.3" />
      <path d="M5.6 16c-1.6.1-2.7-.8-3.3-2 1.6-.1 2.8.6 3.3 2zM4.4 12.3c-1.5-.3-2.3-1.3-2.6-2.6 1.5.3 2.4 1.1 2.6 2.6zM4.6 8.8c-1.1-.9-1.5-2.1-1.3-3.4 1.2.7 1.7 1.8 1.3 3.4z" />
      <path d="M18.4 16c1.6.1 2.7-.8 3.3-2-1.6-.1-2.8.6-3.3 2zM19.6 12.3c1.5-.3 2.3-1.3 2.6-2.6-1.5.3-2.4 1.1-2.6 2.6zM19.4 8.8c1.1-.9 1.5-2.1 1.3-3.4-1.2.7-1.7 1.8-1.3 3.4z" />
    </>
  ),
  pino: (
    <g className="anim-pino">
      <path d="M12 21.6c-3.9-3.7-6.6-7.4-6.6-11a6.6 6.6 0 0 1 13.2 0c0 3.6-2.7 7.3-6.6 11z" />
      <circle cx="12" cy="10.4" r="2.5" />
    </g>
  ),
  telefone: (
    <path d="M5.2 3.5h3l1.7 4.3-2.2 1.4a11.5 11.5 0 0 0 7.1 7.1l1.4-2.2 4.3 1.7v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2z" />
  ),
  email: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  seta: <path d="M4 12h15m-5-5 5 5-5 5" />,
  mais: <path d="M12 5v14M5 12h14" />,
  estrela: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" />,
} as const;

export type NomeIcone = keyof typeof desenhos;

export function Icone({ nome, className, espessura = 1.75 }: { nome: NomeIcone; className?: string; espessura?: number }) {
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

// Marcas reais, nas cores e formas oficiais.
export function IconeWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

export function IconeGoogle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

export function IconeFacebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path fill="#fff" d="M13.5 23v-8.2h2.6l.4-3.1h-3V9.8c0-.9.3-1.5 1.5-1.5h1.6V5.5a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.2H7.6v3.1h2.6V23z" />
    </svg>
  );
}

export function IconeInstagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id="instagram-cor" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FEDA75" />
          <stop offset=".3" stopColor="#FA7E1E" />
          <stop offset=".6" stopColor="#D62976" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#instagram-cor)" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
    </svg>
  );
}
