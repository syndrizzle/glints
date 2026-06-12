import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

// The single app font. Mono fonts require explicit weights.
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Glints — view, tune & copy WebGL shaders",
  description:
    "An open-source gallery to view, tune, and copy WebGL shaders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // next-themes sets data-theme ("light" | "dark") on this element at
      // runtime; the Mint theme keys off those selectors. defaultTheme="light"
      // is configured in app/providers.tsx. suppressHydrationWarning is
      // required because the attribute is injected on the client.
      className={`${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
