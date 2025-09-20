import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import vitePluginBundleObfuscator from "vite-plugin-bundle-obfuscator";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		legacy({
			targets: ["defaults", "not IE 11"],
		}),
		vitePluginBundleObfuscator({
			enable: false,
			threadPool: true,
			autoExcludeNodeModules: true,
			options: {
				compact: true,
				simplify: true,
				numbersToExpressions: true,
				controlFlowFlattening: true,
				deadCodeInjection: true,
				renameGlobals: true,
				selfDefending: true,
			},
		}),
	],
	server: {
		proxy: {
			"/api": {
				target: "http://localhost:3000",
				changeOrigin: true,
			},
		},
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
			"@server": path.resolve(__dirname, "../server/src"),
			"@shared": path.resolve(__dirname, "../shared/src"),
		},
		preserveSymlinks: true,
	},
	optimizeDeps: {
		include: ["@payconductor/shared"],
	},
	esbuild: {
		include: /\.(tsx?|jsx?)$/,
	},
	cacheDir: "../node_modules/.vite",
});
