"use client"

import { Facebook, Instagram } from "lucide-react"

const footerLinks = {
  mapa: [
    { label: "Início", href: "/", sectionId: "inicio" },
    { label: "Diferenciais", href: "/diferenciais", sectionId: "diferenciais" },
    { label: "Como Funciona", href: "/como-funciona", sectionId: "como-funciona" },
    { label: "FAQ", href: "/faq", sectionId: "faq" },
    { label: "Contato", href: "/contato", sectionId: "contato" },
  ],
  links: [
    { label: "Política de Privacidade", href: "/politica-de-privacidade", sectionId: null },
    { label: "Termos de Uso", href: "/termos-de-uso", sectionId: null },
    { label: "Suporte", href: "/contato", sectionId: "contato" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/people/Habilita-F%C3%A1cil/61585396491539/", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/habilita.facil", label: "Instagram" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    window.history.pushState({}, "", "/")
  }

  const handleNavClick = (href: string, sectionId: string | null) => {
    if (sectionId) {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
        window.history.pushState({}, "", href)
      }
    } else {
      window.location.href = href
    }
  }

  return (
    <footer className="relative overflow-hidden px-6 py-16 text-white">
      <div className="absolute inset-0 bg-primary" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <pattern id="footer-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#footer-pattern)" />
        </svg>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-red-800/30 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-red-900/40 blur-3xl" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <button onClick={handleLogoClick} className="mb-6 flex items-center gap-2 group">
              <img
                src="/images/hbf-logo-horizontal-overwhite.svg"
                alt="Habilita Fácil"
                className="h-8 transition-transform duration-300 group-hover:scale-105"
              />
            </button>
            <p className="mb-6 text-white/70">
              A plataforma que conecta alunos, autoescolas (CFCs) e instrutores autônomos de forma simples e eficiente.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-primary hover:scale-110"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Mapa do Site */}
          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wide text-white">Mapa do Site</h4>
            <ul className="space-y-3">
              {footerLinks.mapa.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href, link.sectionId)}
                    className="text-white/70 transition-all duration-300 hover:text-white hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Úteis */}
          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wide text-white">Links Úteis</h4>
            <ul className="space-y-3">
              {footerLinks.links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href, link.sectionId)}
                    className="text-white/70 transition-all duration-300 hover:text-white hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download */}
          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wide text-white">Baixe o App</h4>
            <p className="mb-4 text-white/70">Em breve disponível nas lojas:</p>
            <div className="flex flex-col gap-3">
              <button
                disabled
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 backdrop-blur-sm border border-white/10 cursor-not-allowed opacity-60"
              >
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div>
                  <p className="text-xs text-white/50">Em breve na</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </button>
              <button
                disabled
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 backdrop-blur-sm border border-white/10 cursor-not-allowed opacity-60"
              >
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                <div>
                  <p className="text-xs text-white/50">Em breve no</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/60">
            © {currentYear} Habilita Fácil by Drivin. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
