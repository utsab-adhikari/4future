"use client";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import { FaGithub, FaLinkedin, FaXTwitter, FaFacebook } from "react-icons/fa6";
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
        {/* Footer */}
        <footer className="border-t border-gray-800 py-10 bg-[#0f1117]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-6">
              <div className="flex items-center">
                <div>
                  <strong className="text-white">
                    <Link href="/" className="font-light">
                      SearchThe
                      <span className="text-emerald-400 font-medium">Info</span>
                    </Link>
                  </strong>
                  <p className="text-gray-500 text-sm">
                    Academic Research Platform
                  </p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex gap-5 text-gray-400 text-xl">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  <FaXTwitter />
                </a>
                <a
                  href="https://www.facebook.com/searchtheinfo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  <FaFacebook />
                </a>
              </div>
            </div>

            <div className="text-center text-gray-500 text-sm border-t border-gray-800 pt-4">
              © {new Date().getFullYear()} SearchTheInfo — All Rights Reserved
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
