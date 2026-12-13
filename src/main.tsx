
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App";
import CoverPage from "./CoverPage";
import "./index.css";

const query = new URLSearchParams(window.location.search);
const hasPropertyAndTenant = Boolean(
  query.get("property")?.trim() && query.get("tenant")?.trim(),
);

if (!hasPropertyAndTenant && window.location.pathname !== "/cover") {
  window.history.replaceState(null, "", `/cover${window.location.search}${window.location.hash}`);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: 2,
    },
  },
});

ReactDOM.createRoot(
  document.getElementById("root")!,
).render(
  <React.StrictMode>
    {hasPropertyAndTenant ? (
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    ) : (
      <CoverPage />
    )}
  </React.StrictMode>,
);
