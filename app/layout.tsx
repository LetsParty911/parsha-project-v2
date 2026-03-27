import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Torah Wellsprings",
  description: "Parsha Archive — Weekly Torah insights and teachings.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
} 
