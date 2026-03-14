"use client"

import { Quote } from "lucide-react"
import AnimatedSection from "./animated-section"

const depoimentos = [
  {
    nome: "Carlos Silva",
    tipo: "CFC em São Paulo",
    texto:
      "Desde que começamos a usar o Habilita Fácil, nossa captação de alunos aumentou em 40%. A plataforma é simples e eficiente.",
  },
  {
    nome: "Ana Paula",
    tipo: "Instrutora Autônoma",
    texto:
      "Finalmente consigo organizar minha agenda e ter previsibilidade de renda. Recomendo para todos os instrutores!",
  },
  {
    nome: "Roberto Mendes",
    tipo: "CFC em Belo Horizonte",
    texto:
      "A tecnologia do Habilita Fácil nos ajudou a modernizar todo o atendimento. Nossos alunos adoram a praticidade.",
  },
]

export default function ProvaSocial() {
  return (
    <AnimatedSection id="prova-social" className="bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-dark md:text-4xl">Quem já usa, aprova</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Veja o que CFCs e instrutores estão falando sobre a plataforma.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {depoimentos.map((item, index) => (
            <div key={index} className="relative rounded-2xl border border-gray-200 bg-gray-100 p-6">
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              <p className="mb-6 text-gray-600 italic">"{item.texto}"</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-dark">{item.nome}</p>
                <p className="text-sm text-gray-400">{item.tipo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
