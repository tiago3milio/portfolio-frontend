import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://tiagosantos.dev";

function siteUrlPlugin(siteUrl: string): Plugin {
  const normalizedUrl = siteUrl.replace(/\/+$/, "");

  return {
    name: "inject-site-url",
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", normalizedUrl);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === "/sitemap.xml" || req.url === "/robots.txt") {
          const filePath = path.resolve(
            process.cwd(),
            "public",
            req.url.slice(1),
          );
          if (fs.existsSync(filePath)) {
            const content = fs
              .readFileSync(filePath, "utf-8")
              .replaceAll("__SITE_URL__", normalizedUrl);
            res.setHeader(
              "Content-Type",
              req.url.endsWith(".xml")
                ? "application/xml; charset=utf-8"
                : "text/plain; charset=utf-8",
            );
            res.end(content);
            return;
          }
        }
        next();
      });
    },
    closeBundle() {
      for (const fileName of ["sitemap.xml", "robots.txt"]) {
        const distFile = path.resolve(process.cwd(), "dist", fileName);
        if (fs.existsSync(distFile)) {
          const content = fs
            .readFileSync(distFile, "utf-8")
            .replaceAll("__SITE_URL__", normalizedUrl);
          fs.writeFileSync(distFile, content, "utf-8");
        }
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL?.trim() || DEFAULT_SITE_URL;

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
  };
});
