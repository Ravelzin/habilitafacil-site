"use client"

import { useState, useRef } from "react"
import { ChevronDown } from "lucide-react"
import { motion, useInView } from "framer-motion"

const faqs = [
  {
    pergunta: "Sou CFC, como começo?",
    resposta:
      "É simples! Basta preencher o formulário de contato nesta página. Nossa equipe entrará em contato para configurar sua conta e você já poderá começar a receber alunos.",
  },
  {
    pergunta: "Instrutor autônomo pode usar o sistema?",
    resposta:
      "Sim! O Habilita Fácil foi pensado tanto para autoescolas quanto para instrutores autônomos. Você pode se cadastrar individualmente e começar a receber alunos na sua região.",
  },
  {
    pergunta: "Preciso trocar minha estrutura atual?",
    resposta:
      "Não. O Habilita Fácil se integra à sua operação atual. Você continua com seus veículos, sua forma de trabalhar, apenas com mais organização e mais alunos.",
  },
  {
    pergunta: "Tem suporte e treinamento?",
    resposta:
      "Sim! Oferecemos suporte completo via WhatsApp e treinamento inicial gratuito para você aproveitar ao máximo todas as funcionalidades da plataforma.",
  },
  {
    pergunta: "Quanto custa usar a plataforma?",
    resposta:
      "Entre em contato conosco para conhecer nossos planos. Temos opções flexíveis que se adaptam ao tamanho da sua operação, seja você um CFC ou instrutor autônomo.",
  },
  {
    pergunta: "Como funciona o pagamento dos alunos?",
    resposta:
      "Os alunos pagam diretamente pela plataforma com total segurança. Você recebe os valores na sua conta de forma automática após a confirmação das aulas.",
  },
]

export default function Faq() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0])
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const toggleFaq = (index: number) => {
    setOpenIndexes((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const leftColumn = faqs.filter((_, i) => i % 2 === 0)
  const rightColumn = faqs.filter((_, i) => i % 2 !== 0)

  return (
    <section
      id="faq"
      className="relative bg-gradient-to-b from-white to-gray-50 px-6 py-20 lg:py-28 overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-16 top-20 h-56 w-56 rounded-full border border-primary/10" />
        <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-[15%] top-[20%] h-5 w-5 rounded-full bg-primary/20" />
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 text-center text-3xl font-bold text-dark md:text-4xl"
        >
          Perguntas Frequentes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-12 max-w-2xl text-center text-gray-600"
        >
          Tire suas dúvidas sobre como funciona o Habilita Fácil
        </motion.p>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {leftColumn.map((faq, i) => {
              const index = i * 2
              const isOpen = openIndexes.includes(index)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-primary/30 bg-white shadow-lg"
                      : "border-gray-100 bg-white shadow-sm hover:border-gray-200 hover:shadow-md"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-dark transition-colors hover:text-primary"
                  >
                    <span>{faq.pergunta}</span>
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "bg-primary text-white" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4">
                        <p className="text-gray-600 leading-relaxed">{faq.resposta}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
          <div className="space-y-4">
            {rightColumn.map((faq, i) => {
              const index = i * 2 + 1
              const isOpen = openIndexes.includes(index)
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-primary/30 bg-white shadow-lg"
                      : "border-gray-100 bg-white shadow-sm hover:border-gray-200 hover:shadow-md"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-dark transition-colors hover:text-primary"
                  >
                    <span>{faq.pergunta}</span>
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "bg-primary text-white" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4">
                        <p className="text-gray-600 leading-relaxed">{faq.resposta}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
