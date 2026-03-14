import Link from "next/link"
import type { Metadata } from "next"
import { Shield, ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Política de Privacidade | Habilita Fácil",
  description: "Política de privacidade do Habilita Fácil by Drivin.",
}

export default function PoliticaDePrivacidade() {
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
            <pattern id="privacy-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#privacy-pattern)" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white md:text-4xl">Política de Privacidade</h1>
              <p className="text-white/70 mt-1">Habilita Fácil</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="relative mx-auto max-w-5xl px-6 -mt-20">
        <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
          <div className="prose prose-gray max-w-none">

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 1 – INFORMAÇÕES GERAIS</h2>
            <p className="text-gray-600 leading-relaxed">
              A presente Política de Privacidade contém informações sobre coleta, uso, armazenamento, tratamento e proteção dos dados pessoais dos usuários e visitantes do aplicativo HABILITA FÁCIL, com a finalidade de demonstrar absoluta transparência quanto ao assunto e esclarecer a todos interessados sobre os tipos de dados que são coletados, os motivos da coleta e a forma como os usuários podem gerenciar ou excluir as suas informações pessoais.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Esta Política de Privacidade aplica-se a todos os usuários e visitantes do aplicativo HABILITA FÁCIL e integra os Termos e Condições Gerais de Uso, devidamente inscrita no CNPJ sob o nº <strong>28.977.256/0001-72</strong>, situado em Rua 14, n° 16 (sala), Vila Nova, Vila Velha/ES, CEP 29.105-141, doravante nominada <strong>DRIVIN SISTEMAS</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O presente documento foi elaborado em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei 13.709/18), o Marco Civil da Internet (Lei 12.965/14) e o Regulamento da UE n. 2016/6790. Ainda, o documento poderá ser atualizado em decorrência de eventual atualização normativa, razão pela qual se convida o usuário a consultar periodicamente esta seção.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 2 – COMO RECOLHEMOS OS DADOS PESSOAIS DO USUÁRIO E DO VISITANTE?</h2>
            <p className="text-gray-600 leading-relaxed">
              Os dados pessoais do usuário e visitante são recolhidos pela plataforma da seguinte forma:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-4 ml-4">
              <li><strong>Quando o usuário cria uma conta/perfil no aplicativo HABILITA FÁCIL:</strong> esses dados são os dados de identificação básicos, como e-mail, nome completo, CPF, CNPJ, estado etc. A partir deles, podemos identificar o usuário, além de garantir uma maior segurança e bem-estar às suas necessidades. Ficam cientes os usuários e visitantes de que seu perfil na plataforma estará acessível a outros usuários quando necessário, como durante as prestações de serviço, por motivos legais ou em relação a pedidos de análises diversas.</li>
              <li><strong>Quando um usuário acessa o aplicativo HABILITA FÁCIL:</strong> as informações sobre interação e acesso são coletadas pela empresa para garantir uma melhor experiência ao usuário e visitante. Estes dados podem tratar sobre quais aulas foram acessadas, histórico de aulas realizadas, compartilhamentos de documentos específicos, comentários, visualizações de páginas, perfis e seus IPs de acesso, dentre outras que poderão ser armazenadas e retidas.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 3 – QUAIS DADOS PESSOAIS RECOLHEMOS SOBRE O USUÁRIO E VISITANTE?</h2>
            <p className="text-gray-600 leading-relaxed">Os dados pessoais do usuário e visitante recolhidos são os seguintes:</p>

            <p className="text-gray-600 leading-relaxed font-semibold mt-4">Dados para a criação da conta/perfil na plataforma em caso de cadastro de um Centro de Formação de Condutores (CFC):</p>
            <ol className="list-decimal list-inside text-gray-600 space-y-1 ml-4">
              <li>Nome do CFC;</li>
              <li>Código do CFC;</li>
              <li>CNPJ;</li>
              <li>E-mail Comercial;</li>
              <li>Telefone Comercial;</li>
              <li>CEP do CFC;</li>
              <li>Endereço do CFC;</li>
              <li>Número do Endereço;</li>
              <li>Complemento (opcional);</li>
              <li>Logo do CFC (opcional).</li>
            </ol>

            <p className="text-gray-600 leading-relaxed font-semibold mt-4">Dados para demais cargos (alunos e instrutores de trânsito autônomos):</p>
            <ol className="list-decimal list-inside text-gray-600 space-y-1 ml-4">
              <li>CPF;</li>
              <li>Nome completo;</li>
              <li>Data de nascimento;</li>
              <li>E-mail;</li>
              <li>Foto do perfil;</li>
              <li>Localização atual;</li>
              <li>Renach/ N° de Processo;</li>
              <li>Estado;</li>
              <li>Categoria.</li>
            </ol>

            <p className="text-gray-600 leading-relaxed font-semibold mt-4">Dados para cadastro e registro dos veículos utilizados nas aulas:</p>
            <ol className="list-decimal list-inside text-gray-600 space-y-1 ml-4">
              <li>Modelo;</li>
              <li>Placa;</li>
              <li>Chassi;</li>
              <li>Categoria;</li>
              <li>Ano;</li>
              <li>Registro.</li>
            </ol>

            <p className="text-gray-600 leading-relaxed font-semibold mt-4">Dados para concretizar transações:</p>
            <p className="text-gray-600 leading-relaxed ml-4">
              Dados referentes ao pagamento e transações, tais como, número do cartão de crédito e outras informações sobre o cartão, além dos pagamentos efetuados.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 4 – PARA QUE FINALIDADES UTILIZAMOS OS DADOS PESSOAIS DO USUÁRIO E VISITANTE?</h2>
            <p className="text-gray-600 leading-relaxed">Os dados pessoais do usuário e do visitante coletados e armazenados pela plataforma tem por finalidade:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-4 ml-4">
              <li><strong>Troca de informações com os órgãos competentes:</strong> após a conclusão dos cursos oferecidos pela DRIVIN SISTEMAS, os dados pertinentes são transmitidos de maneira ágil e segura ao Departamento Estadual de Trânsito (DETRAN). Dessa forma, o DETRAN pode receber as informações necessárias para avaliação e emissão das conclusões diretamente em seu próprio domínio. Essa abordagem contribui para uma integração mais eficaz entre os serviços da DRIVIN SISTEMAS e o órgão responsável pela regulamentação do trânsito, proporcionando um processo mais fluido e transparente para os usuários;</li>
              <li><strong>Verificação de localização em tempo real:</strong> Coletamos dados de localização precisa ou aproximada dos dispositivos móveis dos instrutores parceiros quando o aplicativo HABILITA FÁCIL está sendo executado em primeiro plano (app aberto e aparecendo na tela) ou em segundo plano (app aberto, mas sem aparecer na tela). O uso de dados de localização serve para acompanhar as partidas dos usuários e a trajetória do percurso realizado, com o objetivo de termos um registro documental da viagem. Essas informações serão compiladas e, então, auditadas pelo órgão competente (DETRAN). Além disso, os dados de localização coletados do dispositivo dos instrutores parceiros durante a viagem ficam associados à conta do usuário. Esses dados são usados para fins de suporte ao usuário, detecção de fraudes, seguro e disputas judiciais.</li>
              <li><strong>Dados de cadastro:</strong> para permitir o acesso do usuário a determinado conteúdo da plataforma, exclusivo para usuários cadastrados.</li>
              <li><strong>Dados demográficos:</strong> coletamos dados demográficos, como data de nascimento e estado, para confirmar a qualificação do usuário para usar o HABILITA FÁCIL. De acordo com o Código de Trânsito Brasileiro (CTB), para obter a primeira habilitação, é preciso ser penalmente imputável, ou seja, ter 18 (dezoito) anos, saber ler e escrever, possuir documento de identificação e CPF. Além disso, a homologação que o DETRAN promove é regional, ou seja, nem todos os estados brasileiros têm a permissão de usar nossos serviços.</li>
              <li><strong>Dados do veículo:</strong> coletamos dados relacionados aos veículos utilizados pelos instrutores e alunos a fim de evitar falsificações e fraudes, como por exemplo o uso do mesmo veículo simultaneamente por mais de um instrutor ou estar sendo utilizado um veículo que não é cadastrado na base.</li>
              <li><strong>Dados de uso:</strong> coletamos dados sobre a interação dos usuários com nossos serviços, incluindo data e horário de acesso, recursos do aplicativo utilizados, páginas visualizadas, tipo de navegador, falhas do aplicativo e outras atividades do sistema.</li>
              <li><strong>Dados do dispositivo:</strong> coletamos dados sobre os dispositivos usados para acessar nossos serviços, incluindo modelos de hardware, endereços IP ou outros identificadores exclusivos, além de sistemas operacionais e suas versões, software, dados de movimento do dispositivo e dados da rede móvel.</li>
              <li><strong>Previsão do perfil do usuário:</strong> tratamento automatizado de dados pessoais para avaliar o uso na plataforma.</li>
              <li><strong>Comercial:</strong> os dados são usados para personalizar o conteúdo oferecido e gerar subsídio à plataforma para a melhora da qualidade no funcionamento dos serviços.</li>
              <li><strong>Bem-estar do usuário e visitante:</strong> aprimorar o produto e/ou serviço oferecido, facilitar, agilizar e cumprir os compromissos estabelecidos entre o usuário e a empresa, melhorar a experiência dos usuários e fornecer funcionalidades específicas a depender das características básicas do usuário.</li>
              <li><strong>Melhorias da plataforma:</strong> compreender como o usuário utiliza os serviços da plataforma, para ajudar no desenvolvimento de negócios e técnicas.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              O tratamento de dados pessoais para finalidades não previstas nesta Política de Privacidade somente ocorrerá mediante comunicação prévia ao usuário, de modo que os direitos e obrigações aqui previstos permanecem aplicáveis.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 5 – POR QUANTO TEMPO OS DADOS PESSOAIS FICAM ARMAZENADOS?</h2>
            <p className="text-gray-600 leading-relaxed">
              Os dados pessoais do usuário e visitante são armazenados pela plataforma durante o período necessário para a prestação do serviço ou o cumprimento das finalidades previstas no presente documento, conforme o disposto no inciso I do artigo 15 da Lei 13.709/18.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os dados podem ser removidos ou anonimizados a pedido do usuário, excetuando os casos em que a lei oferecer outro tratamento.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Ainda, os dados pessoais dos usuários apenas podem ser conservados após o término de seu tratamento nas seguintes hipóteses previstas no artigo 16 da referida lei:
            </p>
            <ol className="list-decimal list-inside text-gray-600 space-y-2 ml-4">
              <li>Cumprimento de obrigação legal ou regulatória pelo controlador;</li>
              <li>Estudo por órgão de pesquisa, garantida, sempre que possível, a anonimização dos dados pessoais;</li>
              <li>Transferência a terceiro, desde que respeitados os requisitos de tratamento de dados dispostos nesta Lei;</li>
              <li>Uso exclusivo do controlador, vedado seu acesso por terceiro, e desde que anonimizados os dados.</li>
            </ol>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 6 – SEGURANÇA DOS DADOS PESSOAIS ARMAZENADOS</h2>
            <p className="text-gray-600 leading-relaxed">
              A plataforma se compromete a aplicar as medidas técnicas e organizativas aptas a proteger os dados pessoais de acessos não autorizados e de situações de destruição, perda, alteração, comunicação ou difusão de tais dados.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os dados relativos a cartões de crédito são criptografados usando a tecnologia "secure socket layer" (SSL) que garante a transmissão de dados de forma segura e confidencial, de modo que a transmissão dos dados entre o servidor e o usuário ocorre de maneira cifrada e encriptada.
            </p>
            <p className="text-gray-600 leading-relaxed">
              A plataforma não se exime de responsabilidade por culpa exclusiva de terceiros, como em caso de ataque de hackers ou crackers, ou culpa exclusiva do usuário, como no caso em que ele mesmo transfere seus dados a terceiros. O site compromete-se a comunicar o usuário em caso de alguma violação de segurança dos seus dados pessoais.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Os dados pessoais armazenados são tratados com confidencialidade, dentro dos limites legais. No entanto, podemos divulgar suas informações pessoais caso sejamos obrigados pela lei para fazê-lo ou se você violar nossos Termos de Serviço.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 7 – COMPARTILHAMENTO DOS DADOS</h2>
            <p className="text-gray-600 leading-relaxed">
              O compartilhamento de dados do usuário ocorre apenas com os dados referentes a publicações realizadas pelo próprio usuário, tais ações são compartilhadas publicamente com todos os usuários de seu CFC que possuam um cargo de gestão ou professorado.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 8 – OS DADOS PESSOAIS ARMAZENADOS SERÃO TRANSFERIDOS A TERCEIROS?</h2>
            <p className="text-gray-600 leading-relaxed">
              Os dados fornecidos pelos usuários são compartilhados com o DETRAN para fins de, na medida do necessário, permitir que ele realize os serviços pertinentes para o devido processamento de informações e emissão das conclusões.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Informamos que cada DETRAN tem sua própria política de privacidade. Desse modo, recomendamos a leitura das suas políticas de privacidade para compreensão de quais informações pessoais serão usadas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O acesso aos Serviços por meio de aplicativos desenvolvidos para sistemas operacionais de terceiros (como iOS da Apple, Android do Google ou Windows da Microsoft) implica que as respectivas empresas controladoras (Apple Inc., Google Inc. e Microsoft Corporation, incluindo suas subsidiárias e afiliadas) se tornam beneficiárias terceiras deste Contrato. Ressalta-se que essas empresas não são parte signatária deste acordo e não possuem qualquer responsabilidade pela oferta ou suporte dos Serviços aqui tratados. A utilização dos Serviços em tais dispositivos está condicionada à aceitação dos termos de serviço específicos de cada uma dessas plataformas.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 9 – COOKIES OU DADOS DE NAVEGAÇÃO</h2>
            <p className="text-gray-600 leading-relaxed">
              Os cookies referem-se a arquivos de texto enviados pela plataforma ao computador do usuário e visitante e que nele ficam armazenados, com informações relacionadas à navegação no site. Tais informações são relacionadas aos dados de acesso como local e horário de acesso e são armazenadas pelo navegador do usuário e visitante para que o servidor da plataforma possa lê-las posteriormente a fim de personalizar os serviços da plataforma.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário e o visitante da plataforma manifestam conhecer e aceitar que pode ser utilizado um sistema de coleta de dados de navegação mediante à utilização de cookies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O cookie persistente permanece no disco rígido do usuário e visitante depois que o navegador é fechado e será usado pelo navegador em visitas subsequentes ao site. Os cookies persistentes podem ser removidos seguindo as instruções do seu navegador. Já o cookie de sessão é temporário e desaparece depois que o navegador é fechado. É possível redefinir seu navegador da web para recusar todos os cookies, porém alguns recursos da plataforma podem não funcionar corretamente se a capacidade de aceitar cookies estiver desabilitada.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 10 – CONSENTIMENTO</h2>
            <p className="text-gray-600 leading-relaxed">
              Ao utilizar os serviços e fornecer as informações pessoais na plataforma, o usuário está consentindo com a presente Política de Privacidade.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário, ao cadastrar-se, manifesta conhecer e pode exercitar seus direitos de cancelar seu cadastro, acessar e atualizar seus dados pessoais e garante a veracidade das informações por ele disponibilizadas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              O usuário tem direito de retirar o seu consentimento a qualquer tempo entrando em contato através do nosso serviço de atendimento ao cliente, através do número de WhatsApp <strong>+55 27 98845-3596</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Todos os dados pessoais e permissões concedidas pelo usuário são necessárias para implementar recursos ou serviços críticos atuais em nosso aplicativo que se dispõe junto ao DETRAN. A não concessão de informações e permissões fará com que o usuário não tenha acesso completo ao aplicativo HABILITA FÁCIL, visto que necessitamos de tais dados para a elaboração e envio dos relatórios.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 11 – ALTERAÇÕES PARA ESSA POLÍTICA DE PRIVACIDADE</h2>
            <p className="text-gray-600 leading-relaxed">
              Reservamos o direito de modificar essa Política de Privacidade a qualquer momento, então, é recomendável que o usuário e visitante revise-a com frequência.
            </p>
            <p className="text-gray-600 leading-relaxed">
              As alterações e esclarecimentos vão surtir efeito imediatamente após sua publicação na plataforma. Quando realizadas alterações os usuários serão notificados. Ao utilizar o serviço ou fornecer informações pessoais após eventuais modificações, o usuário e visitante demonstra sua concordância com as novas normas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Diante da fusão ou venda da plataforma à outra empresa os dados dos usuários podem ser transferidos para os novos proprietários para que a permanência dos serviços oferecidos.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Se qualquer parte destes Termos for considerada ilegal, inválida ou inaplicável por lei ou decisão judicial, esta parte será desconsiderada e o restante dos Termos continuará válido.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">SEÇÃO 12 – JURISDIÇÃO PARA RESOLUÇÃO DE CONFLITOS</h2>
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
