import App from "@/App";

import About from "@/pages/About";

import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: About,
        path: "about",
      },
    ],
  },
  // {
  //   Component: AdminLayout,
  //   path: "/admin",

  // },
]);

// inside src create folder routes--> index.tsx
