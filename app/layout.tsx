import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { FocusRingCleanup } from "./components/FocusRingCleanup";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Casa Italia | Modern Italian Dining",
    template: "%s | Casa Italia",
  },
  description:
    "Casa Italia — authentic Italian dining, timeless traditions and beautiful moments.",
  openGraph: {
    title: "Casa Italia | Modern Italian Dining",
    description:
      "Authentic Italian flavours, timeless traditions and beautiful moments.",
    type: "website",
    siteName: "Casa Italia",
    images: [
      {
        url: "/images/dining/image_1.png",
        width: 1200,
        height: 630,
        alt: "Fresh Italian pasta at Casa Italia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Italia | Modern Italian Dining",
    description:
      "Authentic Italian flavours, timeless traditions and beautiful moments.",
    images: ["/images/dining/image_1.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${dmSans.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("casaItaliaTheme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-theme-switch">
        <FocusRingCleanup />
        {children}
      </body>
    </html>
  );
}
