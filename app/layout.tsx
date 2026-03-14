import type React from "react"
import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700"] })

export const metadata: Metadata = {
  title: "Habilita Fácil | Continue formando motoristas com mais alunos e organização",
  description:
    "O Habilita Fácil conecta CFCs e instrutores autônomos a uma plataforma moderna para captar e gerenciar alunos. Modernize seu atendimento e receba mais alunos.",
  generator: "v0.app",
  openGraph: {
    title: "Habilita Fácil | Continue formando motoristas com mais alunos e organização",
    description: "Plataforma que conecta CFCs e instrutores autônomos a alunos interessados em aulas de direção.",
    url: "https://habilitafacil.com.br",
    siteName: "Habilita Fácil",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Habilita Fácil | Continue formando motoristas",
    description: "Plataforma que conecta CFCs e instrutores autônomos a alunos interessados em aulas de direção.",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${nunito.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
