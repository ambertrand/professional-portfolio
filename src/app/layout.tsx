import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { canIndexSite, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alex Bertrand | Full-Stack Engineer",
    template: "%s | Alex Bertrand",
  },
  description:
    "Explore the portfolio of Alex Bertrand, a full-stack software engineer building scalable applications and cloud-based systems.",
  openGraph: {
    type: "website",
    siteName: "Alex Bertrand",
    url: "/",
    title: "Alex Bertrand | Full-Stack Engineer",
    description:
      "Explore the portfolio of Alex Bertrand, a full-stack software engineer building scalable applications and cloud-based systems.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alex Bertrand, Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Bertrand | Full-Stack Engineer",
    description:
      "Explore the portfolio of Alex Bertrand, a full-stack software engineer building scalable applications and cloud-based systems.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: canIndexSite(),
    follow: canIndexSite(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${inter.variable} ${manrope.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
