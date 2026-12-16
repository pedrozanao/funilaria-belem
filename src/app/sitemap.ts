import type { MetadataRoute } from "next";
import { enderecoSite } from "@/data/site";

// sitemap.xml: a página única do site, para o Google achar e ler mais rápido.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: enderecoSite, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
