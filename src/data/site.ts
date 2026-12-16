// Endereço público do site. Na Vercel vem do próprio projeto (domínio de produção);
// fora dela, usa o endereço local. Usado na prévia de links, no sitemap e no robots.txt.
export const enderecoSite = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:20129";
