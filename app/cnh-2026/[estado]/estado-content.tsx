"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle, FileText, DollarSign, Clock, BookOpen, Car, Stethoscope, Smartphone, FlaskConical, AlertCircle, ExternalLink } from "lucide-react"

interface EstadoData {
  nome: string
  capital: string
  detran: string
  detranUrl: string
  taxas: {
    primeiraHabilitacao: string
    exameMedico: string
    examePsicologico: string
    provaTeoria: string
    provaPratica: string
    totalEstimado: string
    observacao?: string
  }
}

const etapas = [
  {
    icon: Smartphone,
    titulo: "1. Inscrição pelo App CNH do Brasil",
    descricao: "Baixe o app 'CNH do Brasil' (integrado ao Gov.br) e faça sua inscrição online. Não é mais necessário ir presencialmente ao DETRAN para abrir o processo.",
  },
  {
    icon: DollarSign,
    titulo: "2. Pagamento das Taxas do DETRAN",
    descricao: "Pague as taxas estaduais referentes ao processo de habilitação. Os valores variam por estado (veja a tabela abaixo).",
  },
  {
    icon: Stethoscope,
    titulo: "3. Exames Médico e Psicológico",
    descricao: "Realize os exames em clínicas credenciadas. O teto nacional é R$ 180 (R$ 90 cada), mas alguns estados ainda praticam valores maiores.",
  },
  {
    icon: FlaskConical,
    titulo: "4. Exame Toxicológico",
    descricao: "Obrigatório para categorias A e B. Custa entre R$ 90 e R$ 160. Detecta uso de substâncias nos últimos 90 dias.",
  },
  {
    icon: BookOpen,
    titulo: "5. Curso Teórico (Gratuito)",
    descricao: "O curso teórico é GRATUITO pelo app CNH do Brasil. Não há mais carga horária mínima obrigatória.",
  },
  {
    icon: CheckCircle,
    titulo: "6. Prova Teórica",
    descricao: "30 questões, precisa acertar 21 (70%). Taxa varia por estado.",
  },
  {
    icon: Car,
    titulo: "7. Aulas Práticas (Mínimo 2h)",
    descricao: "O mínimo caiu de 20 para 2 horas. Pode fazer com autoescola ou instrutor autônomo. Custo médio: R$ 70 a R$ 150/hora.",
  },
  {
    icon: CheckCircle,
    titulo: "8. Exame Prático",
    descricao: "Sem baliza e sem ladeira! Pode usar veículo próprio. Primeiro reteste é gratuito.",
  },
  {
    icon: Clock,
    titulo: "9. PPD Digital",
    descricao: "Permissão Para Dirigir emitida automaticamente no app, sem custo adicional. Válida por 1 ano.",
  },
]

export default function EstadoContent({ estado }: { estado: EstadoData }) {
  return (
    <div className="relative z-10 mx-auto max-w-4xl px-6 py-12">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Link
          href="/cnh-2026"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para todos os estados
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm text-gray-600 mb-6">
          <FileText className="h-4 w-4 text-primary" />
          Guia Atualizado 2026
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Como Tirar <span className="text-primary">CNH</span> em {estado.nome}
        </h1>
        <p className="text-gray-600 text-lg">
          Guia completo baseado na <strong>Resolução CONTRAN nº 1.020/2025</strong> e <strong>MP 1327/2025</strong>.
        </p>
      </motion.div>

      {/* Info Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 mb-8"
      >
        <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6">
          <p className="text-sm text-gray-500 mb-1">Capital</p>
          <p className="text-xl font-bold text-gray-900">{estado.capital}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6">
          <p className="text-sm text-gray-500 mb-1">Órgão Responsável</p>
          <a
            href={estado.detranUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-bold text-primary hover:underline inline-flex items-center gap-2"
          >
            {estado.detran}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      {/* Custo Total Estimado - Destaque */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="rounded-3xl border-2 border-green-500 bg-green-50 p-6 md:p-8 mb-8"
      >
        <div className="text-center">
          <p className="text-sm font-semibold text-green-600 uppercase tracking-wide mb-2">Custo Total Estimado em {estado.nome}</p>
          <p className="text-4xl md:text-5xl font-bold text-green-600 mb-2">{estado.taxas.totalEstimado}</p>
          <p className="text-green-700 text-sm">Incluindo taxas, exames e 2 aulas práticas mínimas</p>
        </div>
      </motion.div>

      {/* Tabela de Taxas do Estado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-3xl border border-gray-200 bg-white/80 backdrop-blur-sm p-6 md:p-8 mb-8"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <DollarSign className="h-6 w-6 text-primary" />
          Taxas do {estado.detran}
        </h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Taxa de 1ª Habilitação</span>
            <span className="font-bold text-gray-900">{estado.taxas.primeiraHabilitacao}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Exame Médico</span>
            <span className="font-bold text-gray-900">{estado.taxas.exameMedico}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Exame Psicológico</span>
            <span className="font-bold text-gray-900">{estado.taxas.examePsicologico}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Prova Teórica</span>
            <span className="font-bold text-gray-900">{estado.taxas.provaTeoria}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Prova Prática</span>
            <span className="font-bold text-gray-900">{estado.taxas.provaPratica}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Exame Toxicológico</span>
            <span className="font-bold text-gray-900">R$ 90 a R$ 160</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Aulas Práticas (2h mínimo)</span>
            <span className="font-bold text-gray-900">R$ 140 a R$ 300</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">Curso Teórico</span>
            <span className="font-bold text-green-600">GRATUITO (app)</span>
          </div>
        </div>
        {estado.taxas.observacao && (
          <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-amber-800 text-sm">
              <strong>Obs:</strong> {estado.taxas.observacao}
            </p>
          </div>
        )}
      </motion.div>

      {/* Novidades 2026 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="rounded-3xl border-2 border-primary/20 bg-primary/5 p-6 md:p-8 mb-12"
      >
        <div className="flex items-start gap-4 mb-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20">
            <AlertCircle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              O que mudou em 2026?
            </h2>
            <p className="text-gray-600">
              A Resolução CONTRAN 1.020/2025 revolucionou o processo.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span>Curso teórico <strong>gratuito e online</strong></span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span>Apenas <strong>2 horas</strong> de aula prática</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span><strong>Sem baliza</strong> e sem ladeira</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span>Primeiro <strong>reteste grátis</strong></span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span>Exames <strong>máx R$ 180</strong> (teto nacional)</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            <span>Pode usar <strong>veículo próprio</strong></span>
          </div>
        </div>
      </motion.div>

      {/* Etapas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Passo a Passo em {estado.nome}
        </h2>
        <div className="space-y-4">
          {etapas.map((etapa, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * index }}
              className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <etapa.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">{etapa.titulo}</h3>
                  <p className="text-gray-600 text-sm">{etapa.descricao}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CNH Social */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="rounded-3xl border border-blue-200 bg-blue-50 p-8 mb-12"
      >
        <h2 className="text-xl font-bold text-blue-900 mb-4">CNH Social - Gratuidade Total</h2>
        <p className="text-blue-800 mb-4">
          Se você está inscrito no <strong>CadÚnico</strong> e em situação de vulnerabilidade financeira,
          pode ter direito à <strong>CNH Social</strong> com gratuidade integral.
        </p>
        <p className="text-blue-700 text-sm">
          Consulte o {estado.detran} ou o CRAS de {estado.capital} para verificar os requisitos.
        </p>
      </motion.div>

      {/* Fontes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="rounded-2xl border border-gray-200 bg-gray-50 p-6 mb-12"
      >
        <p className="text-sm text-gray-500">
          <strong>Fontes:</strong> Resolução CONTRAN nº 1.020/2025, MP 1327/2025, {estado.detran}, CNN Brasil, Exame, Agência Brasil.
          Valores de janeiro/2026. Consulte o <a href={estado.detranUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{estado.detran}</a> para taxas atualizadas.
        </p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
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
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Quer tirar CNH em {estado.nome}?
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Encontre instrutores autônomos credenciados em {estado.capital} e região com o Habilita Fácil.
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
  )
}
