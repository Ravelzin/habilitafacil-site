import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Diferenciais from "@/components/diferenciais"
import ComoFunciona from "@/components/como-funciona"
import Faq from "@/components/faq"
import ContatoForm from "@/components/contato-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Diferenciais />
        <ComoFunciona />
        <Faq />
        <ContatoForm />
      </main>
      <Footer />
    </>
  )
}
