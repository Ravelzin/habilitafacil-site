import { notFound } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import EstadoContent from "./estado-content"

// Dados completos de cada estado com valores pesquisados
export const estadosData: Record<string, {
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
}> = {
  // REGIÃO NORTE
  ac: {
    nome: "Acre",
    capital: "Rio Branco",
    detran: "DETRAN-AC",
    detranUrl: "https://detran.ac.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 400",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 80",
      provaPratica: "~R$ 80",
      totalEstimado: "R$ 600 a R$ 900",
      observacao: "Valores estimados. Consulte o DETRAN-AC para taxas atualizadas."
    }
  },
  al: {
    nome: "Alagoas",
    capital: "Maceió",
    detran: "DETRAN-AL",
    detranUrl: "https://www.detran.al.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 450",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 85",
      provaPratica: "~R$ 85",
      totalEstimado: "R$ 650 a R$ 950",
      observacao: "Valores estimados. Consulte o DETRAN-AL para taxas atualizadas."
    }
  },
  ap: {
    nome: "Amapá",
    capital: "Macapá",
    detran: "DETRAN-AP",
    detranUrl: "https://www.detran.ap.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 420",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 600 a R$ 900",
      observacao: "Valores estimados. Consulte o DETRAN-AP para taxas atualizadas."
    }
  },
  am: {
    nome: "Amazonas",
    capital: "Manaus",
    detran: "DETRAN-AM",
    detranUrl: "https://www.detran.am.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 480",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 90",
      provaPratica: "~R$ 90",
      totalEstimado: "R$ 700 a R$ 1.000",
      observacao: "Valores estimados. Consulte o DETRAN-AM para taxas atualizadas."
    }
  },
  ba: {
    nome: "Bahia",
    capital: "Salvador",
    detran: "DETRAN-BA",
    detranUrl: "https://www.detran.ba.gov.br",
    taxas: {
      primeiraHabilitacao: "R$ 180 (RENACH)",
      exameMedico: "R$ 90",
      examePsicologico: "R$ 90",
      provaTeoria: "R$ 90",
      provaPratica: "R$ 90",
      totalEstimado: "R$ 540 a R$ 800",
      observacao: "Lei nº 15.066/2026 reduziu taxas. Valores válidos a partir de março/2026."
    }
  },
  ce: {
    nome: "Ceará",
    capital: "Fortaleza",
    detran: "DETRAN-CE",
    detranUrl: "https://www.detran.ce.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 450",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 85",
      provaPratica: "~R$ 85",
      totalEstimado: "R$ 650 a R$ 950",
      observacao: "Valores estimados. Consulte o DETRAN-CE para taxas atualizadas."
    }
  },
  df: {
    nome: "Distrito Federal",
    capital: "Brasília",
    detran: "DETRAN-DF",
    detranUrl: "https://www.detran.df.gov.br",
    taxas: {
      primeiraHabilitacao: "R$ 65 (RENACH)",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "R$ 65",
      provaPratica: "R$ 65",
      totalEstimado: "R$ 530 a R$ 800",
      observacao: "Tabela de preços 2026 publicada pela Instrução nº 1.604/2025."
    }
  },
  es: {
    nome: "Espírito Santo",
    capital: "Vitória",
    detran: "DETRAN-ES",
    detranUrl: "https://detran.es.gov.br",
    taxas: {
      primeiraHabilitacao: "R$ 533,34 (cat A ou B) / R$ 666,67 (A+B)",
      exameMedico: "R$ 128,40",
      examePsicologico: "R$ 153,09",
      provaTeoria: "R$ 148,15 (reteste)",
      provaPratica: "R$ 148,15 (reteste)",
      totalEstimado: "R$ 700 a R$ 1.100",
      observacao: "Valores oficiais do SIT/DETRAN-ES. CNH definitiva R$ 222,22."
    }
  },
  go: {
    nome: "Goiás",
    capital: "Goiânia",
    detran: "DETRAN-GO",
    detranUrl: "https://www.detran.go.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 450",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 80",
      provaPratica: "~R$ 80",
      totalEstimado: "R$ 600 a R$ 900",
      observacao: "Valores estimados. Consulte o DETRAN-GO para taxas atualizadas."
    }
  },
  ma: {
    nome: "Maranhão",
    capital: "São Luís",
    detran: "DETRAN-MA",
    detranUrl: "https://www.detran.ma.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 400",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 580 a R$ 850",
      observacao: "Valores estimados. Consulte o DETRAN-MA para taxas atualizadas."
    }
  },
  mt: {
    nome: "Mato Grosso",
    capital: "Cuiabá",
    detran: "DETRAN-MT",
    detranUrl: "https://www.detran.mt.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 470",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 85",
      provaPratica: "~R$ 85",
      totalEstimado: "R$ 650 a R$ 950",
      observacao: "Valores estimados. Consulte o DETRAN-MT para taxas atualizadas."
    }
  },
  ms: {
    nome: "Mato Grosso do Sul",
    capital: "Campo Grande",
    detran: "DETRAN-MS",
    detranUrl: "https://www.detran.ms.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 450",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 80",
      provaPratica: "~R$ 80",
      totalEstimado: "R$ 620 a R$ 900",
      observacao: "Valores estimados. Consulte o DETRAN-MS para taxas atualizadas."
    }
  },
  mg: {
    nome: "Minas Gerais",
    capital: "Belo Horizonte",
    detran: "DETRAN-MG",
    detranUrl: "https://www.detran.mg.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 420",
      exameMedico: "R$ 90",
      examePsicologico: "R$ 90",
      provaTeoria: "R$ 110,62",
      provaPratica: "R$ 110,62",
      totalEstimado: "R$ 660 a R$ 900",
      observacao: "Referência CNN Brasil: custo caiu de R$ 2.255 para ~R$ 660."
    }
  },
  pa: {
    nome: "Pará",
    capital: "Belém",
    detran: "DETRAN-PA",
    detranUrl: "https://www.detran.pa.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 430",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 80",
      provaPratica: "~R$ 80",
      totalEstimado: "R$ 620 a R$ 920",
      observacao: "Valores estimados. Consulte o DETRAN-PA para taxas atualizadas."
    }
  },
  pb: {
    nome: "Paraíba",
    capital: "João Pessoa",
    detran: "DETRAN-PB",
    detranUrl: "https://www.detran.pb.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 420",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 600 a R$ 880",
      observacao: "Valores estimados. Consulte o DETRAN-PB para taxas atualizadas."
    }
  },
  pr: {
    nome: "Paraná",
    capital: "Curitiba",
    detran: "DETRAN-PR",
    detranUrl: "https://www.detran.pr.gov.br",
    taxas: {
      primeiraHabilitacao: "R$ 65 (RENACH)",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "R$ 65",
      provaPratica: "R$ 65",
      totalEstimado: "R$ 530 a R$ 800",
      observacao: "Taxas regulamentadas pela Lei Estadual nº 11.019/94."
    }
  },
  pe: {
    nome: "Pernambuco",
    capital: "Recife",
    detran: "DETRAN-PE",
    detranUrl: "https://www.detran.pe.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 460",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 85",
      provaPratica: "~R$ 85",
      totalEstimado: "R$ 650 a R$ 950",
      observacao: "Valores estimados. Consulte o DETRAN-PE para taxas atualizadas."
    }
  },
  pi: {
    nome: "Piauí",
    capital: "Teresina",
    detran: "DETRAN-PI",
    detranUrl: "https://www.detran.pi.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 380",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 70",
      provaPratica: "~R$ 70",
      totalEstimado: "R$ 550 a R$ 820",
      observacao: "Valores estimados. Consulte o DETRAN-PI para taxas atualizadas."
    }
  },
  rj: {
    nome: "Rio de Janeiro",
    capital: "Rio de Janeiro",
    detran: "DETRAN-RJ",
    detranUrl: "https://www.detran.rj.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 500",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 95",
      provaPratica: "~R$ 95",
      totalEstimado: "R$ 700 a R$ 1.050",
      observacao: "Valores estimados. Consulte o DETRAN-RJ para taxas atualizadas."
    }
  },
  rn: {
    nome: "Rio Grande do Norte",
    capital: "Natal",
    detran: "DETRAN-RN",
    detranUrl: "https://www.detran.rn.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 420",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 600 a R$ 880",
      observacao: "Valores estimados. Consulte o DETRAN-RN para taxas atualizadas."
    }
  },
  rs: {
    nome: "Rio Grande do Sul",
    capital: "Porto Alegre",
    detran: "DETRAN-RS",
    detranUrl: "https://www.detran.rs.gov.br",
    taxas: {
      primeiraHabilitacao: "R$ 65 (RENACH)",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "R$ 65",
      provaPratica: "R$ 65",
      totalEstimado: "R$ 530 a R$ 800",
      observacao: "Novas regras em vigor desde 05/01/2026. Valores atualizados em fev/2026."
    }
  },
  ro: {
    nome: "Rondônia",
    capital: "Porto Velho",
    detran: "DETRAN-RO",
    detranUrl: "https://www.detran.ro.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 400",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 580 a R$ 860",
      observacao: "Valores estimados. Consulte o DETRAN-RO para taxas atualizadas."
    }
  },
  rr: {
    nome: "Roraima",
    capital: "Boa Vista",
    detran: "DETRAN-RR",
    detranUrl: "https://www.detran.rr.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 380",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 70",
      provaPratica: "~R$ 70",
      totalEstimado: "R$ 550 a R$ 820",
      observacao: "Valores estimados. Consulte o DETRAN-RR para taxas atualizadas."
    }
  },
  sc: {
    nome: "Santa Catarina",
    capital: "Florianópolis",
    detran: "DETRAN-SC",
    detranUrl: "https://www.detran.sc.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 480",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 85",
      provaPratica: "~R$ 85",
      totalEstimado: "R$ 650 a R$ 950",
      observacao: "Valores estimados. Consulte o DETRAN-SC para taxas atualizadas."
    }
  },
  sp: {
    nome: "São Paulo",
    capital: "São Paulo",
    detran: "DETRAN-SP",
    detranUrl: "https://www.detran.sp.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 350",
      exameMedico: "R$ 90 (Portaria nº 49/2026)",
      examePsicologico: "R$ 90 (Portaria nº 49/2026)",
      provaTeoria: "R$ 52,83",
      provaPratica: "R$ 52,83",
      totalEstimado: "R$ 530 a R$ 720",
      observacao: "Redução de 30-40% nos exames. CNH digital gratuita, física R$ 137,79."
    }
  },
  se: {
    nome: "Sergipe",
    capital: "Aracaju",
    detran: "DETRAN-SE",
    detranUrl: "https://www.detran.se.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 400",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 75",
      provaPratica: "~R$ 75",
      totalEstimado: "R$ 580 a R$ 860",
      observacao: "Valores estimados. Consulte o DETRAN-SE para taxas atualizadas."
    }
  },
  to: {
    nome: "Tocantins",
    capital: "Palmas",
    detran: "DETRAN-TO",
    detranUrl: "https://www.detran.to.gov.br",
    taxas: {
      primeiraHabilitacao: "~R$ 420",
      exameMedico: "R$ 90 (teto)",
      examePsicologico: "R$ 90 (teto)",
      provaTeoria: "~R$ 80",
      provaPratica: "~R$ 80",
      totalEstimado: "R$ 610 a R$ 900",
      observacao: "Valores estimados. Consulte o DETRAN-TO para taxas atualizadas."
    }
  },
}

export function generateStaticParams() {
  return Object.keys(estadosData).map((estado) => ({
    estado,
  }))
}

export default async function EstadoPage({ params }: { params: Promise<{ estado: string }> }) {
  const { estado: estadoSlug } = await params
  const estado = estadosData[estadoSlug.toLowerCase()]

  if (!estado) {
    notFound()
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-24">
        {/* Background decorations */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/10" />
          <div className="absolute -left-48 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[100px]" />
          <div className="absolute right-[10%] bottom-1/4 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[80px]" />
        </div>

        <EstadoContent estado={estado} />
      </main>
      <Footer />
    </>
  )
}
