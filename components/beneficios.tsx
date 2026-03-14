"use client"

import { TrendingUp, Calendar, MessageSquare, Shield } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import AnimatedSection from "./animated-section"
import { useRef } from "react"

const scrollToContato = () => {
  const element = document.getElementById("contato")
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
    window.history.pushState({}, "", "/contato")
  }
}

const beneficios = [
  {
    icon: TrendingUp,
    title: "Mais previsibilidade",
    description: "Tenha um fluxo constante de alunos interessados, sem depender apenas de indicações.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    hoverBg: "group-hover:bg-emerald-500",
  },
  {
    icon: Calendar,
    title: "Agenda organizada",
    description: "Gerencie seus horários de forma inteligente e evite conflitos ou tempos ociosos.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    hoverBg: "group-hover:bg-blue-500",
  },
  {
    icon: MessageSquare,
    title: "Comunicação centralizada",
    description: "Todas as conversas e informações dos alunos em um só lugar, fácil de acessar.",
    color: "text-violet-500",
    bgColor: "bg-violet-500/10",
    hoverBg: "group-hover:bg-violet-500",
  },
  {
    icon: Shield,
    title: "Segurança no mercado",
    description: "Continue atuando mesmo com mudanças nas regras, com uma plataforma que se adapta.",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    hoverBg: "group-hover:bg-amber-500",
  },
]

export default function Beneficios() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [120, -120])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 30])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [15, -15])

  return (
    <AnimatedSection
      id="beneficios"
      className="relative bg-gray-50 px-4 py-20 lg:py-28 overflow-hidden"
      ref={containerRef}
    >
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          style={{ y: y1, rotate: rotate1 }}
          className="absolute -right-20 top-10 h-64 w-64 rounded-full border border-emerald-200/30"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -left-10 bottom-20 h-80 w-80 rounded-full bg-blue-100/30 blur-3xl"
        />
        <motion.div
          style={{ y: y1, rotate: rotate2 }}
          className="absolute right-[15%] bottom-[10%] h-24 w-24 rounded-2xl border border-violet-200/40 rotate-12"
        />
        <motion.div style={{ y: y2 }} className="absolute left-[10%] top-[25%] h-5 w-5 rounded-full bg-amber-300/40" />
        <motion.div
          style={{ y: y1 }}
          className="absolute right-[30%] top-[15%] h-3 w-3 rounded-full bg-emerald-400/30"
        />

        {/* Linhas decorativas */}
        <motion.div
          style={{ y: y2 }}
          className="absolute left-0 top-1/3 h-px w-32 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute right-0 bottom-1/4 h-px w-40 bg-gradient-to-r from-transparent via-blue-300/30 to-transparent"
        />
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <h2 className="mb-4 text-center text-3xl font-bold text-dark md:text-4xl">
          Por que escolher o Habilita Fácil?
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Benefícios que fazem a diferença no seu dia a dia como profissional de formação de condutores.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {beneficios.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="group flex cursor-pointer gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:shadow-xl hover:ring-primary/20"
            >
              <motion.div
                className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl ${item.bgColor} ${item.color} ${item.hoverBg} transition-all duration-300 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg`}
              >
                <item.icon className="h-7 w-7" />
              </motion.div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-dark group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <motion.button
              onClick={scrollToContato}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-bold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:bg-white hover:text-primary hover:shadow-xl hover:ring-2 hover:ring-primary"
            >
              Comece agora mesmo
            </motion.button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
