import ReactDOM from "react-dom/client";
import "@templatefy/shared/index.css";
import "./index.css";
import { App } from "@/app/app.tsx";

const root = document.getElementById("root");
if (root) ReactDOM.createRoot(root).render(<App />);
