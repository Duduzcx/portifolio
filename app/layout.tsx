import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono, Inter } from "next/font/google"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: "ZcxPages",
  description: "ZcxPages",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "any" },
      { url: "/favicon.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  other: {
    "cache-control": "no-cache",
    "last-modified": new Date().toISOString(),
  },
  openGraph: {
    title: "ZcxPages",
    description: "ZcxPages",
    url: "https://zcxpages.netlify.app/",
    siteName: "ZcxPages",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ZcxPages",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZcxPages",
    description: "ZcxPages",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'ZcxPages'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${jetbrainsMono.variable} ${inter.variable} antialiased`}>
      <body className="font-mono">{children}</body>
    </html>
  )
}
