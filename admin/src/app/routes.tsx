import { Login } from "@/app/login";
import { createBrowserRouter } from "react-router";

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
