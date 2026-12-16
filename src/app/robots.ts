import type { MetadataRoute } from "next";
import { enderecoSite } from "@/data/site";

// robots.txt: libera o site inteiro para os buscadores e aponta o sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${enderecoSite}/sitemap.xml`,
  };
}
