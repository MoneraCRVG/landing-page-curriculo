import { Inter } from "next/font/google"; // Alterado de Geist para Inter
import "./globals.css";

// Configurando a fonte Inter
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nicolas Almino | Mídia & WebDev", // Título atualizado
  description: "Portfólio de Produção de Mídia e Desenvolvimento Web com WebGL e React.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" className="scroll-smooth">
      {/* Aplicando a classe da fonte no body */}
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
