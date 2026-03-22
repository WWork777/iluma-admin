import localFont from "next/font/local";
import "./globals.css";
import Header from "./components/Header/Header";

const montserrat = localFont({
  src: "./fonts/Montserrat-VariableFont_wght.ttf",
  variable: "--font-montserrat",
  weight: "100 900",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${montserrat.variable}`}>
      <Header/>
      <body>{children}</body>
    </html>
  );
}
