"use client"

import type React from "react"

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const appScreens = [
  {
    src: "/images/app-screen-1.png",
    alt: "Splash screen - Habilita Fácil",
  },
  {
    src: "/images/app-screen-7.png",
    alt: "Lista de instrutores",
  },
  {
    src: "/images/app-screen-8.png",
    alt: "Perfil do instrutor",
  },
  {
    src: "/images/app-screen-9.png",
    alt: "Agendar aula",
  },
]

export default function Hero() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [direction, setDirection] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 100])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -30])
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 1.5])
  const opacity1 = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0])

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentScreen((prev) => (prev + 1) % appScreens.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [timerKey])

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const nextScreen = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setDirection(1)
    setCurrentScreen((prev) => (prev + 1) % appScreens.length)
    setTimerKey((prev) => prev + 1)
  }

  const prevScreen = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setDirection(-1)
    setCurrentScreen((prev) => (prev - 1 + appScreens.length) % appScreens.length)
    setTimerKey((prev) => prev + 1)
  }

  const goToScreen = (index: number, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setDirection(index > currentScreen ? 1 : -1)
    setCurrentScreen(index)
    setTimerKey((prev) => prev + 1)
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  }

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-20"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1, scale: scale1, opacity: opacity1 }}
          className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/10"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute -left-48 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[100px]"
        />
        <motion.div
          style={{ y: y2, rotate: rotate1 }}
          className="absolute left-[5%] top-[15%] h-32 w-32 rounded-3xl bg-primary/10"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute right-[10%] bottom-1/4 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[80px]"
        />
        <motion.div
          style={{ y: y2, rotate: rotate2 }}
          className="absolute right-[20%] top-[20%] h-24 w-24 rounded-full bg-primary/15"
        />
        <motion.div
          style={{ y: y3, rotate: rotate1 }}
          className="absolute left-[15%] bottom-[25%] h-20 w-20 rotate-45 bg-primary/15"
        />
        <motion.div style={{ y: y3 }} className="absolute right-[5%] top-[40%] h-16 w-16 rounded-full bg-primary/40" />
        <motion.div style={{ y: y4 }} className="absolute left-[8%] top-[50%] h-6 w-6 rounded-full bg-primary/60" />
        <motion.div style={{ y: y4 }} className="absolute right-[12%] top-[60%] h-4 w-4 rounded-full bg-primary/70" />
        <motion.div
          style={{ y: y3, rotate: rotate2 }}
          className="absolute left-[25%] top-[70%] h-12 w-12 rounded-xl bg-primary/20"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-8 lg:flex-row lg:gap-8 lg:px-8 lg:py-12">
        <div className="flex-1 text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-4xl font-bold leading-tight text-dark md:text-5xl lg:text-6xl"
          >
            Conectando <span className="text-primary">Alunos</span>, <span className="text-primary">Autoescolas</span> e{" "}
            <span className="text-primary">Instrutores</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 text-xl leading-relaxed text-gray-700 lg:text-2xl lg:leading-relaxed"
          >
            O Habilita Fácil é a plataforma que une{" "}
            <strong className="text-gray-900">CFCs, instrutores autônomos e alunos</strong> em um único lugar.
            Trabalhamos junto com as autoescolas, oferecendo tecnologia para modernizar a captação de alunos e a gestão
            do seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <Link href="/contato">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-primary px-8 py-4 font-bold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:bg-white hover:text-primary hover:shadow-xl hover:ring-2 hover:ring-primary sm:w-auto"
              >
                <span className="relative z-10">Quero ser parceiro</span>
              </motion.span>
            </Link>
            <Link href="/#como-funciona">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-primary bg-transparent px-8 py-4 font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30 sm:w-auto"
              >
                Sou aluno
              </motion.span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-xs">
            <div className="relative rounded-[3rem] bg-gray-900 p-2 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20">
              <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-gray-900" />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white" style={{ aspectRatio: "9/19.5" }}>
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={currentScreen}
                    src={appScreens[currentScreen].src}
                    alt={appScreens[currentScreen].alt}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={1}
                    onDragEnd={(e, { offset, velocity }) => {
                      const swipe = swipePower(offset.x, velocity.x)

                      if (swipe < -swipeConfidenceThreshold) {
                        nextScreen()
                      } else if (swipe > swipeConfidenceThreshold) {
                        prevScreen()
                      }
                    }}
                    className="absolute inset-0 h-full w-full object-cover cursor-grab active:cursor-grabbing"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent" />
              </div>
              <div className="absolute -right-1 top-24 h-12 w-1 rounded-l-lg bg-gray-700" />
              <div className="absolute -right-1 top-40 h-12 w-1 rounded-l-lg bg-gray-700" />
              <div className="absolute -left-1 top-32 h-16 w-1 rounded-r-lg bg-gray-700" />
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={prevScreen}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-gray-200 transition-colors hover:bg-primary hover:text-white"
                type="button"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex gap-2">
                {appScreens.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => goToScreen(index, e)}
                    type="button"
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentScreen ? "w-6 bg-primary" : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextScreen}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-gray-200 transition-colors hover:bg-primary hover:text-white"
                type="button"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
