import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryProvider } from "./providers/queryProvider.tsx";
import { RouterProvider } from "react-router";
import { router } from "./routes/route.tsx";
import {Toaster} from "sonner";

import "./styles/tailwind.css";
import "./styles/theme.css";
import { CustomCursor } from "./app/components/CustomCursor.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <CustomCursor />
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </QueryProvider>
  </StrictMode>,
);
