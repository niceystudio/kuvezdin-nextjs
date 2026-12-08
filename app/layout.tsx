import type { Metadata } from "next";
import localFont from "next/font/local";
import { EB_Garamond, Noto_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Agentation } from "agentation";
import ScrollReveal from "@/components/ScrollReveal";

const monahOCS = localFont({
  src: "./fonts/MonahOCS.otf",
  variable: "--font-monahocs",
});

const bookSerif = EB_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-book",
  display: "swap",
});

const navSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  axes: ["wdth"],
  variable: "--font-nav",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manastirkuvezdin.rs"),
  alternates: {
    canonical: "/",
  },
  title: "Manastir Kuveždin | Srpska pravoslavna crkva",
  description: "Informativna stranica manastira Kuveždin, Eparhije sremske, Srpske pravoslavne crkve.",
  icons: {
    icon: "/kuvezdin-grb-ikonica.png",
    shortcut: "/kuvezdin-grb-ikonica.png",
    apple: "/kuvezdin-grb-ikonica.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr" className={`${monahOCS.variable} ${bookSerif.variable} ${navSerif.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Y8Y58RTDL4"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Y8Y58RTDL4');
          `}
        </Script>
      </head>
      <body>
        {children}
        <ScrollReveal />
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}

