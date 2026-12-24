"use client";

import dynamic from "next/dynamic";
import ScrollProvider from "../contexts/ScrollContext.jsx";

const App = dynamic(() => import("../App.jsx"), { ssr: false });

export default function HomePage() {
  return (
    <ScrollProvider>
      <App />
    </ScrollProvider>
  );
}
