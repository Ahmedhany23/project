"use client";

import App from "../App.jsx";
import ScrollProvider from "../contexts/ScrollContext.jsx";

export default function HomePage() {
  return (
    <ScrollProvider>
      <App />
    </ScrollProvider>
  );
}
