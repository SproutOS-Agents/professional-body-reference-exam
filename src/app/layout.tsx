import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Professional Body Reference Exam", description: "Professional Body Reference Exam, for the trade that has to do it." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
