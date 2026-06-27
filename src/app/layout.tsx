import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social AI Suite",
  description:
    "MVP visual para administrar clientes, publicaciones, sitios, mensajes y automatizaciones con IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
