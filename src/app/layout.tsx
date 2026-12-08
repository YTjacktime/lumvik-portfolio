import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "The Statue of Laocoön — Bronze and Time",
  description: "An immersive digital study of bronze, sculpture and time by Lumvik.",
  metadataBase: new URL("https://lumvikportfolio.vercel.app"),
  openGraph: {
    title: "The Statue of Laocoön — Bronze and Time",
    description: "An immersive digital study of bronze, sculpture and time by Lumvik.",
    type: "website"
  }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
