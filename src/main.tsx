import React from "react";
import ReactDOM from "react-dom/client";
import "@/styles/global.css";

// Counsel design system dev playground
// The real deliverable is Storybook — run `pnpm storybook`

function App() {
  return (
    <div className="min-h-screen bg-sand-200 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-kilimanjaro-900">
          Counsel
        </h1>
        <p className="font-body text-lg text-sand-800">
          The Order.law Design System
        </p>
        <p className="font-body text-sm text-sand-600">
          Run <code className="font-mono bg-sand-300 px-2 py-0.5 rounded-md">pnpm storybook</code> to explore components.
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
