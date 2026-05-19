import { IBM_Plex_Sans, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const bodySans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const displaySans = Space_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const navSans = Inter({
  variable: "--font-navbar",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Data Strome · Product Operations",
  description: "Enterprise product operations dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodySans.variable} ${displaySans.variable} ${navSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
