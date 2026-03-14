"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, FileText, MapPin } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const estados = [
  { nome: "Acre", sigla: "AC" },
  { nome: "Alagoas", sigla: "AL" },
  { nome: "Amapá", sigla: "AP" },
  { nome: "Amazonas", sigla: "AM" },
  { nome: "Bahia", sigla: "BA" },
  { nome: "Ceará", sigla: "CE" },
  { nome: "Distrito Federal", sigla: "DF" },
  { nome: "Espírito Santo", sigla: "ES" },
  { nome: "Goiás", sigla: "GO" },
  { nome: "Maranhão", sigla: "MA" },
  { nome: "Mato Grosso", sigla: "MT" },
  { nome: "Mato Grosso do Sul", sigla: "MS" },
  { nome: "Minas Gerais", sigla: "MG" },
  { nome: "Pará", sigla: "PA" },
  { nome: "Paraíba", sigla: "PB" },
  { nome: "Paraná", sigla: "PR" },
  { nome: "Pernambuco", sigla: "PE" },
  { nome: "Piauí", sigla: "PI" },
  { nome: "Rio de Janeiro", sigla: "RJ" },
  { nome: "Rio Grande do Norte", sigla: "RN" },
  { nome: "Rio Grande do Sul", sigla: "RS" },
  { nome: "Rondônia", sigla: "RO" },
  { nome: "Roraima", sigla: "RR" },
  { nome: "Santa Catarina", sigla: "SC" },
  { nome: "São Paulo", sigla: "SP" },
  { nome: "Sergipe", sigla: "SE" },
  { nome: "Tocantins", sigla: "TO" },
]

export default function CNH2026Page() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-24">
        {/* Background decorations */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/10" />
          <div className="absolute -left-48 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[100px]" />
          <div className="absolute right-[10%] bottom-1/4 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm text-gray-600 mb-6">
              <FileText className="h-4 w-4 text-primary" />
              Guia Completo por Estado
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Como Tirar <span className="text-primary">CNH em 2026</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-4">
              Com a <strong>Resolução CONTRAN 1.020/2025</strong>, tirar CNH ficou até 70% mais barato!
              Curso teórico gratuito, apenas 2h de aula prática obrigatória e sem baliza na prova.
            </p>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Selecione seu estado e veja o guia completo atualizado.
            </p>
          </motion.div>

          {/* Grid de Estados */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-16">
            {estados.map((estado, index) => (
              <motion.div
                key={estado.sigla}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
              >
                <Link
                  href={`/cnh-2026/${estado.sigla.toLowerCase()}`}
                  className="group block rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                      {estado.nome}
                    </h2>
                    <span className="inline-flex items-center justify-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                      {estado.sigla}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Veja o processo completo para tirar CNH em {estado.nome} em 2026
                  </p>
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    Ver guia completo
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Informational Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-3xl border border-gray-200 bg-white/80 backdrop-blur-sm p-8 mb-12"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Processo de Habilitação em 2026
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  O processo para tirar CNH em 2026 segue a <strong>Resolução CONTRAN n° 1.020/2025</strong> e a <strong>MP 1327/2025</strong>.
                  As principais mudanças incluem: curso teórico <strong>gratuito e online</strong> pelo app CNH do Brasil,
                  apenas <strong>2 horas mínimas</strong> de aula prática (antes eram 20h), prova prática <strong>sem baliza e ladeira</strong>,
                  primeiro reteste gratuito, e teto de <strong>R$ 180</strong> para exames médico + psicológico.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-red-600 to-red-700 p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full">
                <pattern id="cta-pattern" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="white" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#cta-pattern)" />
              </svg>
            </div>
            <div className="relative">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Encontre instrutores em todo o Brasil
              </h3>
              <p className="text-white/80 mb-6 max-w-xl mx-auto">
                Com o Habilita Fácil, você encontra instrutores credenciados perto de você,
                com flexibilidade de horários e preços acessíveis.
              </p>
              <Link href="/contato">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-primary shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  Buscar Instrutor
                  <ArrowRight className="h-5 w-5" />
                </motion.span>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
