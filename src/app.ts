// Mục đích: Điểm neo (entry point) khởi tạo React App, load CSS và mount App vào thẻ div#app.
import React from "react";
import { createRoot } from "react-dom/client";
import "./css/tailwind.css";
import "zmp-ui/zaui.css";
import "./css/app.scss";
import "./css/style.css";
import "./css/responsive.css";
import App from "./components/app";
import appConfig from "../app-config.json";

if (!window.APP_CONFIG) {
  window.APP_CONFIG = appConfig as any;
}

const root = createRoot(document.getElementById("app")!);
root.render(React.createElement(App));
