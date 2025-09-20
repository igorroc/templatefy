import { createBrowserRouter } from "react-router";
import { Login } from "@/app/login";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Login />,
	},
	{
		path: "/admin",
		element: <Login />,
	},
]);
