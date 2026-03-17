import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comparar Minutas",
  description: "Compare documentos de minutas e visualize as diferenças",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <a href="/" className="text-xl font-bold text-blue-700 hover:text-blue-800">
              Comparar Minutas
            </a>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
