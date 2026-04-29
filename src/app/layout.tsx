import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";
import NavLink from "@/app/NavLink";
import { GitHubLogoIcon } from "@radix-ui/react-icons";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Local AI Chat",
  description: "Private AI Chat powered by local models",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-full flex-col antialiased bg-white text-slate-900`}
      >
        <header className="text-sm font-medium border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="mx-auto flex max-w-6xl gap-4 px-4 py-4 items-center">
            <div className="mr-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="font-bold text-slate-900 tracking-tight">Local AI</span>
            </div>
            <NavLink
              className="text-slate-400 hover:text-slate-600 transition-colors data-[active]:text-indigo-600"
              href="/"
            >
              Ask
            </NavLink>
            <NavLink
              className="text-slate-400 hover:text-slate-600 transition-colors data-[active]:text-indigo-600"
              href="/chat"
            >
              Chat
            </NavLink>

            <div className="ml-auto flex items-center gap-4 text-xs font-normal text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
              <span className="hidden sm:inline">Model:</span>
              <code className="font-mono text-indigo-600">{process.env.AI_MODEL || 'Local'}</code>
            </div>
          </div>
        </header>

          <main className="flex grow flex-col bg-slate-50/30">{children}</main>

        <footer className="border-t border-slate-100 bg-white text-sm text-slate-500">
          <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>
              Running on <span className="font-semibold text-slate-700">Local ML Studio</span>.
            </p>
            <div className="flex gap-6 items-center">
              <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                System Online
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
