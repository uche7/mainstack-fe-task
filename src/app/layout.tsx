import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const degular = localFont({
  src: [
    {
      path: "../../public/fonts/degular/degularthin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularlight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularregular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularmedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularsemibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularbold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularblack.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/degular/degularthinitalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularlightitalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularregularitalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularmediumitalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularsemibolditalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularbolditalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/degular/degularblackitalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-degular",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mainstack Dashboard",
  description: "Financial dashboard for revenue tracking and transaction management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${degular.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
