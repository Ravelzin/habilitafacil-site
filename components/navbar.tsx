"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { label: "Início", href: "/", sectionId: "inicio" },
  { label: "Diferenciais", href: "/diferenciais", sectionId: "diferenciais" },
  { label: "Como Funciona", href: "/como-funciona", sectionId: "como-funciona" },
  { label: "CNH 2026", href: "/cnh-2026", sectionId: null },
  { label: "FAQ", href: "/faq", sectionId: "faq" },
  { label: "Contato", href: "/contato", sectionId: "contato" },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    window.history.pushState({}, "", "/")
  }

  const handleNavClick = (href: string, sectionId: string | null) => {
    setMobileMenuOpen(false)
    if (!sectionId) {
      window.location.href = href
      return
    }
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      window.history.pushState({}, "", href)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2 transition-transform duration-300 hover:scale-105"
          aria-label="Voltar ao topo"
        >
          <img src="/images/hbf-logo-horizontal-b.svg" alt="Habilita Fácil" className="h-8" />
        </button>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href, link.sectionId)}
                className="relative text-sm font-semibold uppercase tracking-wide text-dark transition-colors duration-300 hover:text-primary"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Abrir menu">
          {mobileMenuOpen ? <X className="h-6 w-6 text-dark" /> : <Menu className="h-6 w-6 text-dark" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href, link.sectionId)}
                  className="block w-full py-3 text-left text-sm font-semibold uppercase tracking-wide text-dark transition-colors duration-300 hover:text-primary"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
