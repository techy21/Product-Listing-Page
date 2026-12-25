import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Listing Page",
  description: "Browse our products",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <main className="mx-auto max-w-7xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold sm:text-3xl">
            Product Listing Page
          </h1>
          {children}
        </main>
      </body>
    </html>
  );
}
