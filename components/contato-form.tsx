"use client"

import type React from "react"
import { useState, useRef, type FormEvent } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, CheckCircle, MapPin, Clock, ArrowRight, Instagram } from "lucide-react"

interface FormData {
  nome: string
  whatsapp: string
  email: string
  instagram: string
  mensagem: string
}

interface InputFieldProps {
  label: string
  id: keyof FormData
  type?: string
  required?: boolean
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  focusedField: string | null
  setFocusedField: (field: string | null) => void
}

function InputField({
  label,
  id,
  type = "text",
  required = false,
  placeholder,
  value,
  onChange,
  focusedField,
  setFocusedField,
}: InputFieldProps) {
  return (
    <div className="relative group">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        required={required}
        value={value}
        onChange={onChange}
        onFocus={() => setFocusedField(id)}
        onBlur={() => setFocusedField(null)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition-all duration-300 ${
          focusedField === id ? "border-primary bg-white shadow-md" : "border-gray-200 hover:border-gray-300"
        }`}
      />
    </div>
  )
}

export default function ContatoForm() {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    whatsapp: "",
    email: "",
    instagram: "",
    mensagem: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(false)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "7d5b8776-6c41-4294-a8cb-39ae3c5efdc9",
          name: formData.nome,
          email: formData.email,
          phone: formData.whatsapp,
          subject: `Novo contato de ${formData.nome}`,
          message: `
Nome: ${formData.nome}
WhatsApp: ${formData.whatsapp}
E-mail: ${formData.email}
Instagram/Site: ${formData.instagram || "Não informado"}

Mensagem:
${formData.mensagem || "Sem mensagem adicional"}
          `.trim(),
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitted(true)
        window.history.pushState({}, "", "/contato")
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <section id="contato" className="bg-white px-6 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-2xl rounded-3xl bg-gray-50 border border-gray-200 p-8 text-center md:p-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100"
          >
            <CheckCircle className="h-10 w-10 text-emerald-500" />
          </motion.div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">Recebemos seus dados!</h2>
          <p className="text-gray-600">Em breve nossa equipe entrará em contato pelo WhatsApp ou e-mail informado.</p>
        </motion.div>
      </section>
    )
  }

  return (
    <section id="contato" className="relative bg-white px-6 py-24 lg:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gray-200/50 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.3) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute -right-20 top-20 h-64 w-64 rounded-full border border-gray-200" />
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600 mb-6"
          >
            <Mail className="h-4 w-4 text-primary" />
            Fale conosco
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Vamos <span className="text-primary">conversar</span>?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-xl mx-auto"
          >
            Preencha o formulário e nossa equipe entrará em contato em até 24 horas
          </motion.p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-red-600 to-red-700 p-8">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full">
                  <pattern id="contact-pattern" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="white" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#contact-pattern)" />
                </svg>
              </div>

              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-3">Informações de Contato</h3>
                <p className="text-white/70 mb-8">Estamos aqui para ajudar você a dar o próximo passo.</p>

                <div className="space-y-5">
                  <motion.a
                    href="mailto:comercial@teorico.com.br"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm transition-all group-hover:bg-white/30 group-hover:scale-110">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">E-mail</p>
                      <p className="text-white font-semibold">comercial@teorico.com.br</p>
                    </div>
                  </motion.a>

                  <motion.a
                    href="https://wa.me/5527997590254"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm transition-all group-hover:bg-white/30 group-hover:scale-110">
                      <svg
                        fill="currentColor"
                        width="20"
                        height="20"
                        viewBox="0 0 32 32"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-white"
                      >
                        <path d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-0.038-0.070-2.109 7.702 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809h0.006c8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507l0 0zM16.062 28.228h-0.005c-0 0-0.001 0-0.001 0-2.319 0-4.489-0.64-6.342-1.753l0.056 0.031-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353h-0zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852l0.010 0.009c-0.799-0.74-1.484-1.587-2.037-2.521l-0.028-0.052c-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604l0.006-0.017c0.043-0.087 0.068-0.188 0.068-0.296 0-0.131-0.037-0.253-0.101-0.357l0.002 0.003c-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463l-0.001 0.002c-0.802 0.761-1.3 1.834-1.3 3.023 0 0.026 0 0.053 0.001 0.079l-0-0.004c0.131 1.467 0.681 2.784 1.527 3.857l-0.012-0.015c1.604 2.379 3.742 4.282 6.251 5.564l0.094 0.043c0.548 0.248 1.25 0.513 1.968 0.74l0.149 0.041c0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078l-0.031 0.004c1.069-0.223 1.956-0.868 2.497-1.749l0.009-0.017c0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542l0.003 0.019c-0.092-0.155-0.34-0.247-0.712-0.434z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">WhatsApp</p>
                      <p className="text-white font-semibold">(27) 99759-0254</p>
                    </div>
                  </motion.a>

                  <motion.a
                    href="https://instagram.com/habilita.facil"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm transition-all group-hover:bg-white/30 group-hover:scale-110">
                      <Instagram className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">Instagram</p>
                      <p className="text-white font-semibold">@habilita.facil</p>
                    </div>
                  </motion.a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
              >
                <Clock className="h-6 w-6 text-primary mb-3" />
                <p className="text-sm text-gray-500">Atendimento</p>
                <p className="text-gray-900 font-semibold">Seg - Sáb</p>
                <p className="text-gray-900 font-semibold">9h às 18h</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
              >
                <MapPin className="h-6 w-6 text-primary mb-3" />
                <p className="text-sm text-gray-500">Localização</p>
                <p className="text-gray-900 font-semibold">Todo o Brasil</p>
                <p className="text-gray-900 font-semibold">100% online</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-3xl border border-gray-200 bg-white p-8 md:p-10 shadow-xl shadow-gray-100"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <InputField
                  label="Nome completo"
                  id="nome"
                  required
                  placeholder="Digite seu nome completo"
                  value={formData.nome}
                  onChange={handleChange}
                  focusedField={focusedField}
                  setFocusedField={setFocusedField}
                />
              </div>

              <InputField
                label="WhatsApp"
                id="whatsapp"
                type="tel"
                required
                placeholder="(00) 00000-0000"
                value={formData.whatsapp}
                onChange={handleChange}
                focusedField={focusedField}
                setFocusedField={setFocusedField}
              />
              <InputField
                label="E-mail (opcional)"
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange}
                focusedField={focusedField}
                setFocusedField={setFocusedField}
              />

              <div className="md:col-span-2">
                <InputField
                  label="Instagram ou site (opcional)"
                  id="instagram"
                  placeholder="@seuinstagram ou www.seusite.com"
                  value={formData.instagram}
                  onChange={handleChange}
                  focusedField={focusedField}
                  setFocusedField={setFocusedField}
                />
              </div>

              <div className="md:col-span-2 relative">
                <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem (opcional)
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  value={formData.mensagem}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("mensagem")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Escreva sua mensagem aqui..."
                  className={`w-full resize-none rounded-xl border bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition-all duration-300 ${
                    focusedField === "mensagem"
                      ? "border-primary bg-white shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl bg-red-50 border border-red-200 p-4 text-red-600"
              >
                Ocorreu um erro ao enviar. Por favor, tente novamente.
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={isLoading}
              whileTap={{ scale: 0.98 }}
              className="group mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-primary py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70 relative overflow-hidden shadow-lg shadow-primary/30"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Enviando...
                </span>
              ) : (
                <>
                  <span className="relative">Enviar mensagem</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </motion.button>

            <p className="mt-4 text-center text-sm text-gray-500">
              <span className="inline-flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Seus dados estão seguros conosco
              </span>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
