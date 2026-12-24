/* eslint-disable react/prop-types, react-refresh/only-export-components */
import "../index.css";
import "../styles/redesign.css";

export const metadata = {
  title: "Ahmed Hany Eldesouky | Frontend Engineer",
  description: "Portfolio of Ahmed Hany Eldesouky, frontend engineer.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon-180x180.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{const p=new URLSearchParams(location.search).get("perf");const n=navigator;const low=!!n.connection?.saveData||(n.deviceMemory!=null&&n.deviceMemory<=4)||(n.hardwareConcurrency!=null&&n.hardwareConcurrency<=4);const high=n.deviceMemory>=8&&n.hardwareConcurrency>=8&&innerWidth>=1440;document.documentElement.dataset.perf=p==="low"||p==="high"?p:low?"low":high?"high":"mid"})()`,
          }}
        />
        <link rel="preload" as="font" href="/fonts/inter-latin.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" href="/fonts/space-grotesk-latin.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          href="/5X5-hq.webp"
          type="image/webp"
          // eslint-disable-next-line react/no-unknown-property
          fetchPriority="high"
        />
        <meta name="theme-color" content="#0c0c0d" />
      </head>
      <body className="dark">{children}</body>
    </html>
  );
}
