import Link from "next/link"
import type { Metadata } from "next"
import { FileText, ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Termos e Condições Gerais de Uso | Habilita Fácil",
  description: "Termos e condições gerais de uso do Habilita Fácil by Drivin.",
}

export default function TermosDeUso() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-primary py-6 shadow-lg">
        <div className="mx-auto max-w-5xl px-6">
          <Link href="/" className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-80">
            <img src="/images/hbf-logo-horizontal-overwhite.svg" alt="Habilita Fácil" className="h-8" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="relative bg-primary pb-32 pt-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full">
            <pattern id="terms-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#terms-pattern)" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white md:text-4xl">Termos e Condições Gerais de Uso</h1>
              <p className="text-white/70 mt-1">Habilita Fácil</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="relative mx-auto max-w-5xl px-6 -mt-20">
        <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">
              Os serviços do HABILITA FÁCIL são fornecidos pela pessoa jurídica OU física com a seguinte Razão Social/nome: <strong>DRIVIN SOLUÇÕES EIRELLI ME</strong>, pessoa jurídica de direito privado, inscrita no C.N.P.J/MF sob o número <strong>28.977.256/0001-72</strong>, com sede na Rua 14, n° 16 (sala), Vila Nova, Vila Velha/ES, CEP 29.105-141, titular da propriedade intelectual sobre software, website, aplicativos, conteúdos e demais ativos relacionados à plataforma HABILITA FÁCIL.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 1 – DO OBJETO</h2>
            <p className="text-gray-600 leading-relaxed">
              A plataforma visa licenciar o uso de seu software, website, aplicativos e demais ativos de propriedade intelectual, fornecendo ferramentas para auxiliar e dinamizar o dia a dia dos seus usuários.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A plataforma caracteriza-se pela prestação do seguinte serviço: telemetria para aulas práticas realizadas por Centros de Formação de Condutores (CFC) ou instrutores de trânsito autônomos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A plataforma realiza a venda à distância por meio eletrônico dos seguintes produtos ou serviços: venda de saldo para marcação de aulas práticas presenciais e usufruir do serviço de telemetria.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 2 – DA ACEITAÇÃO</h2>
            <p className="text-gray-600 leading-relaxed">
              O presente Termo estabelece obrigações contratadas de livre e espontânea vontade, por tempo indeterminado, entre a plataforma e as pessoas físicas ou jurídicas, usuárias do site ou aplicativo HABILITA FÁCIL.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Ao utilizar a plataforma o usuário aceita integralmente as presentes normas e compromete-se a observá-las, sob o risco de aplicação das penalidades cabíveis.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A aceitação do presente instrumento é imprescindível para o acesso e para a utilização de quaisquer serviços fornecidos pela empresa. Caso não concorde com as disposições deste instrumento, o usuário não deve utilizá-los.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 3 – DO ACESSO DOS USUÁRIOS</h2>
            <p className="text-gray-600 leading-relaxed">
              Serão utilizadas todas as soluções técnicas à disposição do responsável pela plataforma para permitir o acesso ao serviço 24 (vinte e quatro) horas por dia, 7 (sete) dias por semana. No entanto, a navegação na plataforma ou em alguma de suas páginas poderá ser interrompida, limitada ou suspensa para atualizações, modificações ou qualquer ação necessária ao seu bom funcionamento.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 4 – DO CADASTRO</h2>
            <p className="text-gray-600 leading-relaxed">
              O acesso às funcionalidades da plataforma exigirá a realização de um cadastro prévio e, a depender dos serviços ou produtos escolhidos, o pagamento de determinado valor.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Ao se cadastrar o usuário deverá informar dados completos, recentes e válidos, sendo de sua exclusiva responsabilidade manter referidos dados atualizados, bem como o usuário se compromete com a veracidade dos dados fornecidos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário se compromete a não informar seus dados cadastrais e/ou de acesso à plataforma a terceiros, responsabilizando-se integralmente pelo uso que deles seja feito.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Menores de 18 (dezoito) anos e aqueles que não possuírem plena capacidade civil não deverão utilizar da plataforma e os serviços ou produtos, sendo de responsabilidade exclusiva de seus responsáveis legais o eventual acesso por menores de idade e por aqueles que não possuem plena capacidade civil sem a prévia autorização.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Mediante a realização do cadastro o usuário declara e garante expressamente ser plenamente capaz, podendo exercer e usufruir livremente dos serviços e produtos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário deverá fornecer um endereço de e-mail e número de contato válido, através do qual o site realizará todas as comunicações necessárias.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Após a confirmação do cadastro, o usuário possuirá um login e uma senha pessoal, a qual assegura ao usuário o acesso individual à mesma. Desta forma, compete ao usuário exclusivamente a manutenção de referida senha de maneira confidencial e segura, evitando o acesso indevido às informações pessoais.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Toda e qualquer atividade realizada com o uso da senha será de responsabilidade do usuário, que deverá informar prontamente a plataforma em caso de uso indevido da respectiva senha.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Não será permitido ceder, vender, alugar ou transferir, de qualquer forma, a conta, que é pessoal e intransferível.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Caberá ao usuário assegurar que o seu equipamento seja compatível com as características técnicas que viabilize a utilização da plataforma e dos serviços ou produtos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário poderá, a qualquer tempo, requerer o cancelamento de seu cadastro junto ao aplicativo HABILITA FÁCIL. O seu cancelamento será realizado o mais rapidamente possível, desde que não sejam verificados débitos em aberto.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário, ao aceitar os Termos e Política de Privacidade, autoriza expressamente a plataforma a coletar, usar, armazenar, tratar, ceder ou utilizar as informações derivadas do uso dos serviços, do site e quaisquer plataformas, incluindo todas as informações preenchidas pelo usuário quando realizar ou atualizar seu cadastro, além de outras expressamente descritas na Política de Privacidade que deverá ser autorizada pelo usuário.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 5 – DOS SERVIÇOS OU PRODUTOS</h2>
            <p className="text-gray-600 leading-relaxed">
              A plataforma poderá disponibilizar para o usuário um conjunto específico de funcionalidades e ferramentas para otimizar o uso dos serviços e produtos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Na plataforma os serviços ou produtos oferecidos estão descritos e apresentados com o maior grau de exatidão, contendo informações sobre suas características, qualidades, quantidades, composição, preço, garantia, prazos de validade e origem, entre outros dados, bem como sobre os riscos que apresentam à saúde e segurança do usuário.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Antes de finalizar a compra sobre determinado produto ou serviço, o usuário deverá se informar sobre as suas especificações e sobre a sua destinação.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A entrega de serviços ou produtos adquiridos na plataforma será informada no momento da finalização da compra.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 6 – DOS PREÇOS</h2>
            <p className="text-gray-600 leading-relaxed">
              O preço pago pelo usuário é final e não reembolsável, a menos que seja determinado pela DRIVIN SOLUÇÕES EIRELLI ME.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A plataforma se reserva no direito de reajustar unilateralmente, a qualquer tempo, os valores dos serviços ou produtos sem consulta ou anuência prévia do usuário.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os valores aplicados são aqueles que estão em vigor no momento do pedido.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Na contratação de determinado serviço ou produto, a plataforma poderá solicitar as informações financeiras do usuário, como CPF, endereço de cobrança e dados de cartões. Ao inserir referidos dados o usuário concorda que sejam cobrados, de acordo com a forma de pagamento que venha a ser escolhida, os preços vigentes e informados quando da contratação.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 7 – DO SUPORTE</h2>
            <p className="text-gray-600 leading-relaxed">
              A DRIVIN SOLUÇÕES EIRELLI ME disponibiliza uma ampla estrutura de atendimento para o tratamento de reclamações, via aplicativo HABILITA FÁCIL, com o objetivo de evitar a judicialização de controvérsias que, eventualmente, possam surgir com o uso dos Serviços. Utilize essas ferramentas como primeiro meio para a solução de problemas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Estes serviços de atendimento ao usuário estarão disponíveis nos seguintes dias e horários: de segunda à sexta, das 07:00h até as 23:00h e nos sábados das 07:00h até as 17:00h, através do número de atendimento <strong>+55 27 98845-3596</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário também poderá buscar a solução de problemas por meio do serviço Consumidor.gov.br, que é disponibilizado gratuitamente aos consumidores de todo o país.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Estes Termos serão regidos e interpretados exclusivamente de acordo com as leis do Brasil.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 8 – DAS RESPONSABILIDADES</h2>
            <p className="text-gray-600 leading-relaxed font-semibold">É de responsabilidade do usuário:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Quaisquer danos ocasionados por acidentes de passageiros e/ou pedestres, despesas médico-hospitalares, invalidez permanente total, parcial por acidente e morte acidental;</li>
              <li>Quaisquer danos ocasionados ao veículo utilizado para prestação dos serviços ou às estruturas por ele comprometidas;</li>
              <li>Defeitos técnicos originados no próprio sistema do usuário;</li>
              <li>A correta utilização da plataforma, dos serviços ou produtos oferecidos, prezando pela boa convivência, pelo respeito e cordialidade entre os usuários;</li>
              <li>Pelo cumprimento e respeito ao conjunto de regras disposto nesse Termo de Condições Geral de Uso, na respectiva Política de Privacidade e na legislação nacional e internacional;</li>
              <li>Pela proteção aos dados de acesso à sua conta/perfil (login e senha).</li>
            </ul>
            <p className="text-gray-600 leading-relaxed font-semibold mt-4">É de responsabilidade da DRIVIN SOLUÇÕES EIRELLI ME:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Indicar as características do serviço ou produto;</li>
              <li>Os defeitos encontrados no serviço ou produto oferecido desde que lhe tenha dado causa;</li>
              <li>As informações que foram por ele divulgadas, sendo que os comentários ou informações divulgadas por usuários são de inteira responsabilidade dos próprios usuários;</li>
              <li>Os conteúdos ou atividades ilícitas praticadas através da sua plataforma.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              A plataforma não se responsabiliza por links externos contidos em seu sistema que possam redirecionar o usuário à ambiente externo a sua rede.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Não poderão ser incluídos links externos ou páginas que sirvam para fins comerciais ou publicitários ou quaisquer informações ilícitas, violentas, polêmicas, pornográficas, xenofóbicas, discriminatórias ou ofensivas.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 9 – DOS DIREITOS AUTORAIS</h2>
            <p className="text-gray-600 leading-relaxed">
              O presente Termo de Uso concede aos usuários uma licença não exclusiva, não transferível e não sublicenciável, para acessar e fazer uso da plataforma e dos serviços e produtos por ela disponibilizados.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A estrutura do site ou aplicativo, as marcas, logotipos, nomes comerciais, layouts, gráficos e design de interface, imagens, ilustrações, fotografias, apresentações, vídeos, conteúdos escritos e de som e áudio, programas de computador, banco de dados, arquivos de transmissão e quaisquer outras informações e direitos de propriedade intelectual da razão social Drivin Soluções EIRELI, observados os termos da Lei da Propriedade Industrial (Lei nº 9.279/96), Lei de Direitos Autorais (Lei nº 9.610/98) e Lei do Software (Lei nº 9.609/98), estão devidamente reservados.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Este Termos de Uso não cede ou transfere ao usuário qualquer direito, de modo que o acesso não gera qualquer direito de propriedade intelectual ao usuário, exceto pela licença limitada ora concedida.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O uso da plataforma pelo usuário é pessoal, individual e intransferível, sendo vedado qualquer uso não autorizado, comercial ou não-comercial. Tais usos consistirão em violação dos direitos de propriedade intelectual, sendo puníveis nos termos da legislação aplicável.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 10 – DAS SANÇÕES</h2>
            <p className="text-gray-600 leading-relaxed">
              Sem prejuízo das demais medidas legais cabíveis, a razão social Drivin Soluções EIRELI poderá, a qualquer momento, advertir, suspender ou cancelar a conta do usuário:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Que violar qualquer dispositivo do presente Termo;</li>
              <li>Que descumprir os seus deveres de usuário;</li>
              <li>Que tiver qualquer comportamento fraudulento, doloso ou que ofenda a terceiros.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 11 – DA RESCISÃO</h2>
            <p className="text-gray-600 leading-relaxed">
              A não observância das obrigações pactuadas neste Termo de Uso ou da legislação aplicável poderá, sem prévio aviso, ensejar a imediata rescisão unilateral por parte da razão social Drivin Soluções EIRELI e o bloqueio de todos os serviços prestados ao usuário.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 12 – DAS ALTERAÇÕES</h2>
            <p className="text-gray-600 leading-relaxed">
              Os itens descritos no presente instrumento poderão sofrer alterações, unilateralmente e a qualquer tempo, para adequar ou modificar os serviços, bem como para atender novas exigências legais. As alterações serão veiculadas pelo aplicativo HABILITA FÁCIL e o usuário poderá optar por aceitar o novo conteúdo ou por cancelar o uso dos serviços.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os serviços oferecidos podem, a qualquer tempo e unilateralmente, e sem qualquer aviso prévio, ser deixados de fornecer, alterados em suas características, bem como restringido para o uso ou acesso.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Se qualquer parte destes Termos for considerada ilegal, inválida ou inaplicável por lei ou decisão judicial, esta parte será desconsiderada e o restante dos Termos continuará válido.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 13 – DO FORO</h2>
            <p className="text-gray-600 leading-relaxed">
              Para a solução de controvérsias decorrentes do presente instrumento será aplicado integralmente o Direito brasileiro.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os eventuais litígios deverão ser apresentados no foro da comarca em que se encontra a sede da empresa.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-600 hover:shadow-lg"
            >
              <ArrowLeft className="h-5 w-5" />
              Voltar para a página inicial
            </Link>
          </div>
        </div>
      </main>

      {/* Footer spacing */}
      <div className="h-16" />
    </div>
  )
}
