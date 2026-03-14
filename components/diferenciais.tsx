"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Check, Building2, Users, GraduationCap, ArrowRight, Sparkles } from "lucide-react"
const cards = [
  {
    title: "Para",
    highlight: "Autoescolas/CFCs",
    icon: Building2,
    stat: "+40%",
    statLabel: "mais alunos",
    benefits: ["Captação de novos alunos", "Gestão simplificada", "Maior visibilidade online", "Relatórios detalhados"],
    cta: "Cadastrar minha autoescola",
  },
  {
    title: "Para",
    highlight: "Instrutores",
    icon: Users,
    stat: "2x",
    statLabel: "mais ganhos",
    benefits: ["Novos clientes qualificados", "Agenda automática", "Recebimento garantido", "Avaliações e reputação"],
    cta: "Quero ser instrutor parceiro",
  },
  {
    title: "Para",
    highlight: "Alunos",
    icon: GraduationCap,
    stat: "4.9",
    statLabel: "satisfação",
    benefits: ["Agendamento fácil", "Instrutores perto de você", "Avaliações reais", "Pagamento seguro"],
    cta: "Começar agora",
  },
]

const scrollToContato = () => {
  const element = document.getElementById("contato")
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
    window.history.pushState({}, "", "/contato")
  }
}

const stats = [
  { value: "500+", label: "Autoescolas parceiras" },
  { value: "2.000+", label: "Instrutores ativos" },
  { value: "50.000+", label: "Alunos conectados" },
  { value: "4.9", label: "Avaliação média" },
]

export default function Diferenciais() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [-30, 60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 40])

  return (
    <section
      id="diferenciais"
      className="relative bg-gradient-to-b from-white via-gray-50/50 to-white px-6 py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.03) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-20 w-px h-40 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-20 w-px h-40 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
        />
      </div>

      <div className="mx-auto max-w-7xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Soluções para todos os perfis</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Nossos <span className="text-primary">Diferenciais</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Benefícios exclusivos para cada perfil. Escolha o seu e comece agora.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {cards.map((card, index) => {
            const Icon = card.icon
            const isHovered = hoveredCard === index

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`
                  relative group rounded-2xl p-8
                  bg-white border border-gray-100 shadow-lg
                  transition-all duration-500
                  hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2
                  ${isHovered ? "scale-[1.02]" : ""}
                `}
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-primary/5 blur-xl -z-10"
                  style={{ transform: "scale(0.95)" }}
                />

                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 rounded-xl bg-red-50 border border-red-100 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">{card.stat}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">{card.statLabel}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-gray-400 text-sm">{card.title}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{card.highlight}</h3>
                </div>

                <ul className="space-y-3 mb-8">
                  {card.benefits.map((benefit, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 group/item cursor-default"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 + i * 0.05 }}
                    >
                      <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-100 transition-all duration-300 group-hover/item:bg-primary">
                        <Check className="h-3 w-3 text-primary group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-sm text-gray-600 group-hover/item:text-gray-900 group-hover/item:translate-x-1 transition-all">
                        {benefit}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContato}
                  className="relative w-full py-4 rounded-xl font-semibold text-white overflow-hidden bg-primary hover:bg-red-600 transition-all duration-300 group/btn shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                  <span className="relative flex items-center justify-center gap-2">
                    {card.cta}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative group p-6 rounded-xl bg-white border border-gray-100 shadow-md text-center hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-1/2 transition-all duration-300" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
