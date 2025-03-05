import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./page/RootLayout.tsx";
import LoginPage from "./page/LoginPage.tsx";
import ErrorPage from "./page/ErrorPage.tsx";
import Homepage from "./page/Homepage.tsx";
import ItemPage from "./page/ItemPage.tsx";
import { ThemeProvider } from "./components/theme-provider";
import "./index.css";

const BrowserRouter = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
      {
        path: "/home",
        element: <Homepage />,
      },
      {
        path: "/item",
        element: <ItemPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="light" storageKey="vite-color">
      <RouterProvider router={BrowserRouter}></RouterProvider>
    </ThemeProvider>
  </StrictMode>
);
