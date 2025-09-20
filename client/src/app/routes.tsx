import { createBrowserRouter } from "react-router";
import { Login } from "@/app/login";
import { Register } from "@/app/register";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Login />,
	},
	{
		path: "/login",
		element: <Login />,
	},
	{
		path: "/register",
		element: <Register />,
	},
]);
