"use client"

import {
  Building2,
  User,
  GraduationCap,
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
  Star,
  MapPin,
  Calendar,
  Wallet,
} from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import AnimatedSection from "./animated-section"
import { useRef, useState } from "react"

const features = [
  {
    icon: Building2,
    title: "Autoescolas / CFCs",
    description: "Tecnologia que potencializa seu negócio",
    stats: "+40%",
    statsLabel: "mais alunos",
    benefits: [
      { icon: TrendingUp, text: "Captação de novos alunos" },
      { icon: Zap, text: "Gestão simplificada" },
      { icon: Star, text: "Maior visibilidade online" },
      { icon: Shield, text: "Relatórios detalhados" },
    ],
    cta: "Cadastrar minha autoescola",
    featured: true,
  },
  {
    icon: User,
    title: "Instrutores",
    description: "Autonomia e agenda sempre cheia",
    stats: "2x",
    statsLabel: "mais ganhos",
    benefits: [
      { icon: MapPin, text: "Novos clientes qualificados" },
      { icon: Calendar, text: "Agenda automática" },
      { icon: Wallet, text: "Recebimento garantido" },
      { icon: Star, text: "Avaliações e reputação" },
    ],
    cta: "Quero ser instrutor parceiro",
    featured: false,
  },
  {
    icon: GraduationCap,
    title: "Alunos",
    description: "Sua CNH de forma prática e fácil",
    stats: "100%",
    statsLabel: "gratuito",
    benefits: [
      { icon: MapPin, text: "Encontre instrutores próximos" },
      { icon: Star, text: "Compare avaliações e preços" },
      { icon: Calendar, text: "Agende aulas facilmente" },
      { icon: TrendingUp, text: "Acompanhe seu progresso" },
    ],
    cta: "Começar agora",
    featured: false,
  },
]

export default function ParaQuemE() {
  const containerRef = useRef(null)
  const [activeCard, setActiveCard] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -150])

  return (
    <AnimatedSection
      id="diferenciais"
      className="relative bg-[#0a0a0a] px-4 py-24 lg:py-32 overflow-hidden"
      ref={containerRef}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient orbs */}
        <motion.div
          style={{ y: y1 }}
          className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]"
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4"
          >
            Soluções Completas
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Nossos Diferenciais</h2>
          <p className="mx-auto max-w-xl text-lg text-gray-400">
            Uma plataforma que conecta e beneficia todos os envolvidos no processo de habilitação.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setActiveCard(index)}
              onHoverEnd={() => setActiveCard(null)}
              className={`group relative ${index === 0 ? "lg:row-span-2" : ""}`}
            >
              <motion.div
                animate={{
                  scale: activeCard === index ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent backdrop-blur-sm p-8 transition-all duration-500 hover:border-primary/50 hover:bg-white/[0.09] ${index === 0 ? "flex flex-col" : ""}`}
              >
                {/* Glow effect on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeCard === index ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none"
                />

                {/* Top row: Icon + Stats */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20"
                  >
                    <feature.icon className="h-7 w-7 text-primary" />
                  </motion.div>

                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">{feature.stats}</div>
                    <div className="text-sm text-gray-500">{feature.statsLabel}</div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="relative z-10 mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>

                {/* Benefits */}
                <div className={`relative z-10 space-y-3 ${index === 0 ? "flex-1" : ""} mb-8`}>
                  {feature.benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-3 group/item cursor-default"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 group-hover/item:bg-primary/20 transition-colors">
                        <benefit.icon className="h-4 w-4 text-gray-400 group-hover/item:text-primary transition-colors" />
                      </div>
                      <span className="text-gray-300 group-hover/item:text-white transition-colors">
                        {benefit.text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative z-10 w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all duration-300 group/btn overflow-hidden"
                >
                  <span className="relative z-10">{feature.cta}</span>
                  <motion.div className="relative z-10" animate={{ x: activeCard === index ? 4 : 0 }}>
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>

                  {/* Shine effect */}
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  />
                </motion.button>

                {/* Corner accent line */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
                  <div className="absolute top-0 right-0 w-12 h-[1px] bg-gradient-to-l from-primary/50 to-transparent" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "500+", label: "Autoescolas parceiras" },
            { value: "2.000+", label: "Instrutores ativos" },
            { value: "50.000+", label: "Alunos cadastrados" },
            { value: "4.9", label: "Avaliação média" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
              className="text-center p-6 rounded-xl border border-white/5 transition-colors"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
