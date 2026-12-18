import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 90 só na foto da capa (tela inteira); o resto usa o padrão 75.
  images: { qualities: [75, 90] },
  // O endereço antigo da Vercel leva para o domínio próprio, para o site ter um
  // endereço só. O arquivo de verificação do Google fica de fora para a
  // propriedade antiga continuar verificada no Search Console.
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
