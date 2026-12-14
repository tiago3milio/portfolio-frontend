import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryProvider } from "./providers/queryProvider.tsx";
import { RouterProvider } from "react-router";
import { router } from "./routes/route.tsx";
import { Toaster } from "sonner";
import { ErrorBoundary } from "./app/components/ErrorBoundary";

import "./styles/tailwind.css";
import "./styles/theme.css";

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <StrictMode>
      <QueryProvider>
        <RouterProvider router={router} />
        <Toaster
          theme="dark"
          richColors
          position="top-right"
          toastOptions={{
            style: {
              background: "#13161e",
              border: "1px solid #262b3d",
              color: "#f1f5f9",
            },
          }}
        />
      </QueryProvider>
    </StrictMode>
  </ErrorBoundary>,
);
