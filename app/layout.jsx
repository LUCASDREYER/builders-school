import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "900"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  metadataBase: new URL("https://builders.com.br"),
  title: "Builders School | Educação multilíngue com afeto e propósito",
  description:
    "Formando seres humanos completos, capazes de aprender, ensinar e conviver. Educação Infantil ao Ensino Médio, currículo multilíngue e Zero Waste School.",
  openGraph: {
    title: "Builders School",
    description: "Educação multilíngue com afeto e propósito.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
