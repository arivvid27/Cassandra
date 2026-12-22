import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

/**
 * IBM Plex. Mono carries the terminal and the metadata (what the machine says).
 * Serif carries the narrative and the section headlines (what we're telling you).
 * The two share proportions on purpose — the dossier feels like one document.
 */
const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plexSerif = IBM_Plex_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project CASSANDRA",
  description:
    "Kernel level containment for rogue AI agents. An eBPF rooted guard that watches, scores and freezes agents while they run.",
  metadataBase: new URL("https://cassandra.fragmos.dev"),
  openGraph: {
    title: "Project CASSANDRA",
    description: "Kernel level containment for rogue AI agents.",
    url: "https://cassandra.fragmos.dev",
    siteName: "CASSANDRA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexMono.variable} ${plexSerif.variable} dark h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
