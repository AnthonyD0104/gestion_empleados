import "bootstrap/dist/css/bootstrap.min.css";
import { Outfit } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Sistema de Gestión de Empleados",
  description: "Portal administrativo para la gestión de empleados",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${outfit.variable}`}>
      <body className="d-flex flex-column min-vh-100">
        <main className="flex-shrink-0 flex-grow-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

