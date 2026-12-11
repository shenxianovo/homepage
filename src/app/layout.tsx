import type { Metadata } from "next"
import { GoogleAnalytics } from "@/components/google-analytics"
import { SiteJsonLd } from "@/components/json-ld"
import { Ripple } from "@/components/ripple"
import { ShapeDefs } from "@/components/shape-defs"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/data/site"
import { siteTitle } from "@/lib/metadata"
import "./globals.css"

// Pages set their own canonical and share card through pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: siteTitle, template: `%s | ${site.name}` },
  description: site.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteJsonLd />
        <ShapeDefs />
        <Ripple />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  )
}
