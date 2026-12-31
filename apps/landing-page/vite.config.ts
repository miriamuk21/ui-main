import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const repository = process.env.GITHUB_REPOSITORY
const repositoryName = repository?.split("/")[1]
const isUserOrOrganizationPage = repositoryName?.endsWith(".github.io")
const base = repositoryName && !isUserOrOrganizationPage ? `/${repositoryName}/` : "/"

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
