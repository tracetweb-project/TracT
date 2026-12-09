import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const { VITE_GOOGLE_SITE_VERIFICATION: verificationToken } = loadEnv(
    mode,
    process.cwd(),
    "VITE_",
  );
  const verificationMeta = verificationToken
    ? `<meta name="google-site-verification" content="${verificationToken.replace(/[&"<>]/g, (character) => `&#${character.charCodeAt(0)};`)}" />`
    : "";

  return {
    plugins: [
      react(),
      {
        name: "google-search-console-verification",
        transformIndexHtml(html) {
          return verificationMeta
            ? html.replace("</head>", `  ${verificationMeta}\n  </head>`)
            : html;
        },
      },
    ],
  };
});
