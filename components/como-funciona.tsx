"use client"

import { useState, useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { UserPlus, Search, CreditCard, CalendarCheck, Building2, ArrowRight, CheckCircle2, Zap } from "lucide-react"
const scrollToContato = () => {
  const element = document.getElementById("contato")
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
    window.history.pushState({}, "", "/contato")
  }
}

const tabs = [
  { id: "alunos", label: "Sou Aluno" },
  { id: "instrutores", label: "Sou Instrutor" },
  { id: "autoescolas", label: "Sou Autoescola" },
]

const stepsAlunos = [
  { icon: UserPlus, title: "Cadastre-se Grátis", description: "Crie sua conta em menos de 1 minuto" },
  { icon: Search, title: "Encontre o Ideal", description: "Instrutores e CFCs avaliados perto de você" },
  { icon: CreditCard, title: "Agende com Segurança", description: "Pagamento protegido e confirmação instantânea" },
  { icon: CalendarCheck, title: "Tire sua CNH", description: "Acompanhe sua evolução até a aprovação" },
]

const stepsInstrutores = [
  { icon: UserPlus, title: "Cadastro Rápido", description: "Perfil profissional em minutos" },
  { icon: Search, title: "Defina sua Agenda", description: "Você controla horários e valores" },
  { icon: CreditCard, title: "Receba Alunos", description: "Leads qualificados sem esforço" },
  { icon: CalendarCheck, title: "Aumente sua Renda", description: "Ganhe mais com recorrência" },
]

const stepsAutoescolas = [
  { icon: Building2, title: "Cadastre seu CFC", description: "Perfil completo da autoescola" },
  { icon: UserPlus, title: "Vincule Instrutores", description: "Gerencie toda sua equipe" },
  { icon: Search, title: "Seja Encontrado", description: "Visibilidade para novos alunos" },
  { icon: CalendarCheck, title: "Escale seu Negócio", description: "Relatórios e gestão centralizada" },
]

const ctaTexts = {
  alunos: { text: "Começar Agora - É Grátis", benefit: "Mais de 500 instrutores disponíveis" },
  instrutores: { text: "Quero Receber Alunos", benefit: "Aumente seus ganhos em até 40%" },
  autoescolas: { text: "Cadastrar Minha Autoescola", benefit: "Gestão completa + novos alunos" },
}

export default function ComoFunciona() {
  const [activeTab, setActiveTab] = useState("alunos")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [-100, 200])
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 150])
  const y3 = useTransform(scrollYProgress, [0, 1], [-80, 180])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 100])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -45])
  const scale1 = useTransform(scrollYProgress, [0, 1], [0.8, 1.3])

  const steps = activeTab === "alunos" ? stepsAlunos : activeTab === "instrutores" ? stepsInstrutores : stepsAutoescolas
  const cta = ctaTexts[activeTab as keyof typeof ctaTexts]

  return (
    <section id="como-funciona" className="relative overflow-hidden px-6 py-20 lg:py-28" ref={ref}>
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Camada mais lenta - fundo */}
        <motion.div
          style={{ y: y1, scale: scale1 }}
          className="absolute -left-48 -top-24 h-[600px] w-[600px] rounded-full border-[3px] border-primary/30"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute -right-64 top-0 h-[700px] w-[700px] rounded-full border-2 border-white/10"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/30 blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px]"
        />

        {/* Camada média */}
        <motion.div
          style={{ y: y2, rotate: rotate1 }}
          className="absolute left-[8%] top-[15%] h-28 w-28 rotate-45 border-[3px] border-primary/40 bg-primary/10"
        />
        <motion.div
          style={{ y: y2, rotate: rotate2 }}
          className="absolute right-[12%] top-[25%] h-24 w-24 rounded-full border-[3px] border-white/20"
        />
        <motion.div
          style={{ y: y3 }}
          className="absolute left-[20%] bottom-[20%] h-20 w-20 rounded-2xl border-2 border-primary/30 bg-primary/10"
        />

        {/* Camada mais rápida - frente */}
        <motion.div
          style={{ y: y3, rotate: rotate1 }}
          className="absolute right-[8%] bottom-[30%] h-16 w-16 rotate-12 border-2 border-white/25"
        />
        <motion.div style={{ y: y4 }} className="absolute left-[5%] top-[50%] h-8 w-8 rounded-full bg-primary/50" />
        <motion.div style={{ y: y4 }} className="absolute right-[15%] top-[60%] h-6 w-6 rounded-full bg-primary/60" />
        <motion.div style={{ y: y3 }} className="absolute left-[30%] top-[70%] h-4 w-4 rounded-full bg-white/30" />
        <motion.div
          style={{ y: y4, rotate: rotate2 }}
          className="absolute right-[25%] bottom-[15%] h-12 w-12 rounded-lg border-2 border-primary/40"
        />
      </div>

      {/* Pattern de pontos no fundo */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="white" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#grid-dots)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <Zap className="h-4 w-4" />
            Simples, rápido e gratuito para começar
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4 text-center text-3xl font-bold text-white md:text-4xl lg:text-5xl"
        >
          Como Funciona?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mb-10 max-w-2xl text-center text-lg text-white/60"
        >
          Em apenas 4 passos você já está pronto para usar o Habilita Fácil
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12 flex justify-center"
        >
          <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-300 md:px-8 md:py-3 md:text-base ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-px lg:block">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={`${activeTab}-${step.title}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.06]"
              >
                <div className="relative z-10 mb-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl transition-all duration-300 group-hover:shadow-primary/30 group-hover:shadow-2xl">
                    <step.icon className="h-9 w-9 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-lg shadow-primary/40">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm text-white/50">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <motion.button
              onClick={scrollToContato}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-bold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/40"
            >
              {cta.text}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          <p className="flex items-center gap-2 text-sm text-white/50">
            <CheckCircle2 className="h-4 w-4 text-green-400" />
            {cta.benefit}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
