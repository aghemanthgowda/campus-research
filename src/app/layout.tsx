import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://campus-research.nexumprojects.dev"),
  title: {
    default: "Campus Research — University Submission & Review Portal",
    template: "%s · Campus Research",
  },
  description:
    "A premium research submission and peer-review portal for universities. Students submit projects and papers; reviewers screen, track, and approve them.",
  keywords: [
    "research portal",
    "academic submissions",
    "peer review",
    "university",
    "Campus Research",
    "Nexum Projects",
  ],
  authors: [{ name: "Nexum Projects" }],
  creator: "Nexum Projects",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Campus Research — University Submission & Review Portal",
    description:
      "Submit, screen, peer-review and approve academic research in one premium portal.",
    type: "website",
    siteName: "Campus Research",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Research",
    description:
      "A premium research submission and peer-review portal for universities.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-base font-sans text-[#e7e7ea] antialiased">
        {children}
      </body>
    </html>
  );
}
