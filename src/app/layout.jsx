import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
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
        <link
          rel="preload"
          as="image"
          href="/5X5.webp"
          fetchPriority="high"
          imageSizes="(max-width: 860px) 200px, 26vw"
        />
        <meta name="theme-color" content="#0c0c0d" />
      </head>
      <body className="dark">{children}</body>
    </html>
  );
}
