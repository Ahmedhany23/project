import "../styles/fonts-latin.css";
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
  const perfBootScript = `(function(){try{var s=new URLSearchParams(location.search).get('perf');var t;if(s==='low'||s==='high'){t=s;}else if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){t='low';}else{var n=navigator;if(n.connection&&n.connection.saveData){t='low';}else if(typeof n.deviceMemory==='number'&&n.deviceMemory<=4){t='low';}else if(typeof n.hardwareConcurrency==='number'&&n.hardwareConcurrency<=4){t='low';}else if(window.matchMedia('(pointer: coarse)').matches){t='low';}else if((window.devicePixelRatio||1)>=2&&screen.width<1600){t='mid';}else if((typeof n.hardwareConcurrency!=='number'||n.hardwareConcurrency>=8)&&(typeof n.deviceMemory!=='number'||n.deviceMemory>=8)){t='high';}else{t='mid';}}document.documentElement.dataset.perf=t;}catch(e){document.documentElement.dataset.perf='mid';}})();`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: perfBootScript }} />
        <link
          rel="preload"
          as="font"
          href="/fonts/space-grotesk-latin-wght-normal.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/inter-latin-wght-normal.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="image"
          href="/5X5-duotone.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <meta name="theme-color" content="#0c0c0d" />
      </head>
      <body className="dark">{children}</body>
    </html>
  );
}
