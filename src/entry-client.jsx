import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes.jsx";
import { SocketIOContextProvider } from "./contexts/SocketIOContext.jsx";

const router = createBrowserRouter(routes);

ReactDOM.hydrateRoot(
    document.getElementById("root"),
    <React.StrictMode>
        <App>
            <SocketIOContextProvider>
                <RouterProvider router={router} />
            </SocketIOContextProvider>
        </App>
    </React.StrictMode>,
);
