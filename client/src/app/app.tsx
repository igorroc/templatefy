import { router } from "@/app/routes.tsx";
import { Toaster } from "@templatefy/shared";
import { ThemeProvider } from "@templatefy/shared";
import { StrictMode } from "react";
import { RouterProvider } from "react-router";

export function App() {
	return (
		<StrictMode>
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				<RouterProvider router={router} />
				<Toaster />
			</ThemeProvider>
		</StrictMode>
	);
}
