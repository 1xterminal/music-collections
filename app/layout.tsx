import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link"; // Import Link

// butstrep
import "bootstrap/dist/css/bootstrap.min.css";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Koleksi Musik Saya",
  description: "Project Quiz React",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <Link className="navbar-brand" href="/">
              Music Collections
            </Link>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" href="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/explore">
                    Explore
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <main>{children}</main> {/* Wrap children in main for semantic HTML */}
      </body>
    </html>
  );
}