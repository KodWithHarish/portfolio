import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Apple",
  description: "Next.js AI Chatbot",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            try {
              var saved = localStorage.getItem("theme");
              var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
              var theme = (saved === "light" || saved === "dark") ? saved : (prefersDark ? "dark" : "light");
              document.documentElement.setAttribute("data-theme", theme);
            } catch (e) {}
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
