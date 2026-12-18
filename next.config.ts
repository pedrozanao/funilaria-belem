import type { NextConfig } from "next";

// Política de conteúdo (CSP): o navegador só carrega o que vem do próprio site, mais o mapa do Google
// em "Onde estamos". 'unsafe-inline' nos scripts é necessário porque o Next coloca pequenos scripts na
// página (e o layout tem o da animação); 'unsafe-eval' só no modo de desenvolvimento.
const dev = process.env.NODE_ENV === "development";
const politica = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const seguranca = [
  { key: "Content-Security-Policy", value: politica },
  // Ninguém consegue mostrar o site dentro de outro site (golpe de "clique escondido").
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  // Sempre HTTPS, também no www.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 90 só na foto da capa (tela inteira); o resto usa o padrão 75.
  images: { qualities: [75, 90] },
  // O endereço antigo da Vercel leva para o domínio próprio, para o site ter um
  // endereço só. O arquivo de verificação do Google fica de fora para a
  // propriedade antiga continuar verificada no Search Console.
  async headers() {
    return [{ source: "/:caminho*", headers: seguranca }];
  },
  async redirects() {
    return [
      {
        source: "/:caminho((?!google0884bd6cb69b3a27\\.html$).*)",
        has: [{ type: "host", value: "funilaria-belem\\.vercel\\.app" }],
        destination: "https://funilariabelem.com.br/:caminho",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
