import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-[#070A1A] text-white min-h-screen">

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Imagem de Fundo com Opacidade Ajustada para o Contraste */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/img/hero-bg.png"
            alt="background"
            className="w-full h-full object-cover opacity-40"
          />
          {/* Vinheta escura nas bordas para misturar com o fundo do site */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070A1A] via-transparent to-[#070A1A]" />
        </div>

        {/* Caixa Centralizada (Efeito Glassmorphism / Vidro) */}
        <div className="relative z-10 max-w-4xl w-full bg-[#0d122e]/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-16 flex flex-col items-center text-center shadow-2xl">
          
          {/* Badge Superior */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 height-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <p className="text-[10px] md:text-xs uppercase tracking-widest text-gray-300 font-medium">
              by HexaFox Solutions
            </p>
          </div>

          {/* Títulos Principal */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Proteção inteligente
          </h1>
          <h2 className="text-2xl md:text-4xl font-serif italic text-gray-200 mt-2 tracking-wide">
            para seus dispositivos
          </h2>

          {/* Descrição */}
          <p className="max-w-2xl mt-6 text-sm md:text-base text-gray-300/90 leading-relaxed">
            Segurança premium para smartphones, notebooks e eletrônicos de alto valor.
            <br className="hidden md:inline" /> Tecnologia de ponta para proteger o que mais importa.
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto justify-center">
            <button className="bg-white text-black hover:bg-gray-200 transition-colors px-6 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 shadow-lg">
              Ver Apólices <span>→</span>
            </button>
            
            <button className="border border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/10 transition-all px-6 py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2">
              Saiba Mais 
              {/* Ícone discreto simulando o (i) da imagem */}
              <span className="text-xs border border-white/60 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[10px]">i</span>
            </button>
          </div>

        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="px-6 md:px-16 py-20 max-w-7xl mx-auto">
        {/* Cabeçalho da Seção com o Badge de 100% Digital */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-white">Benefícios</h2>
            <p className="text-gray-400 mt-3 text-base md:text-lg">
              Tudo o que você precisa para manter seus dispositivos protegidos com tranquilidade.
            </p>
          </div>
          {/* Badge Direita */}
          <div className="flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/5 px-4 py-2 rounded-full self-start md:self-auto">
            <span className="text-cyan-400 text-sm">🛡️</span>
            <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase">100% Digital</span>
          </div>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1: Proteção contra roubo */}
          <div className="group relative bg-[#090D22] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between min-h-[420px] transition-all hover:border-white/10 hover:shadow-xl">
            {/* Container da Imagem Principal */}
            <div className="w-full h-56 overflow-hidden relative">
              <img src="/assets/img/beneficios-roubo.png" alt="Proteção contra roubo" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              {/* Badge interno do Card */}
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Proteção</span>
              </div>
            </div>
            {/* Textos */}
            <div className="p-6 pt-4 bg-gradient-to-t from-[#090D22] via-[#090D22] to-transparent">
              <h3 className="text-xl font-bold text-white">Proteção contra roubo</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Cobertura completa em caso de furto ou roubo de seu dispositivo, com substituição rápida.
              </p>
            </div>
          </div>

          {/* Card 2: Cobertura contra danos */}
          <div className="group relative bg-[#090D22] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between min-h-[420px] transition-all hover:border-white/10 hover:shadow-xl">
            <div className="w-full h-56 overflow-hidden relative">
              <img src="/assets/img/beneficios-danos.png" alt="Cobertura contra danos" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Proteção</span>
              </div>
            </div>
            <div className="p-6 pt-4 bg-gradient-to-t from-[#090D22] via-[#090D22] to-transparent">
              <h3 className="text-xl font-bold text-white">Cobertura contra danos</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Proteção para danos acidentais, quedas, quebras de tela e danos por líquidos.
              </p>
            </div>
          </div>

          {/* Card 3: Atendimento rápido */}
          <div className="group relative bg-[#090D22] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between min-h-[420px] transition-all hover:border-white/10 hover:shadow-xl">
            <div className="w-full h-56 overflow-hidden relative">
              <img src="/assets/img/beneficios-atendimento.png" alt="Atendimento rápido" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Proteção</span>
              </div>
            </div>
            <div className="p-6 pt-4 bg-gradient-to-t from-[#090D22] via-[#090D22] to-transparent">
              <h3 className="text-xl font-bold text-white">Atendimento rápido</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Suporte 24/7 com atendimento em até 4 horas para acionamento de sinistros.
              </p>
            </div>
          </div>

          {/* Card 4: Segurança digital avançada */}
          <div className="group relative bg-[#090D22] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between min-h-[420px] transition-all hover:border-white/10 hover:shadow-xl">
            <div className="w-full h-56 overflow-hidden relative">
              <img src="/assets/img/beneficios-seguranca.png" alt="Segurança digital avançada" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Proteção</span>
              </div>
            </div>
            <div className="p-6 pt-4 bg-gradient-to-t from-[#090D22] via-[#090D22] to-transparent">
              <h3 className="text-xl font-bold text-white">Segurança digital avançada</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Monitoramento digital com validação de IMEI e rastreamento de dispositivos.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 md:px-16 py-24 max-w-7xl mx-auto">
        {/* Cabeçalho da Seção */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white tracking-tight">
            Em 4 passos simples
          </h2>
          <p className="text-gray-400 mt-2 text-base">
            você protege seu dispositivo com a <span className="text-indigo-400 font-medium">FoxGuard</span>
          </p>
        </div>

        {/* Grid dos 4 Passos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          {/* Passo 01 */}
          <div className="flex flex-col">
            <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
              01
            </span>
            <h3 className="font-bold text-white text-lg mt-3">
              Cadastro da apólice
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Cadastre seu dispositivo em poucos minutos pela plataforma digital, sem burocracia.
            </p>
          </div>

          {/* Passo 02 */}
          <div className="flex flex-col">
            <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(192,132,252,0.3)]">
              02
            </span>
            <h3 className="font-bold text-white text-lg mt-3">
              Validação do IMEI
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Nosso sistema verifica automaticamente o IMEI do aparelho para garantir autenticidade.
            </p>
          </div>

          {/* Passo 03 */}
          <div className="flex flex-col">
            <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
              03
            </span>
            <h3 className="font-bold text-white text-lg mt-3">
              Proteção ativa
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              A proteção é ativada imediatamente após a confirmação do pagamento.
            </p>
          </div>

          {/* Passo 04 */}
          <div className="flex flex-col">
            <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(192,132,252,0.3)]">
              04
            </span>
            <h3 className="font-bold text-white text-lg mt-3">
              Suporte especializado
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Conte com nossa equipe de especialistas disponível 24 horas por dia, 7 dias por semana.
            </p>
          </div>

        </div>

        {/* Seção Inferior: Métricas / Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-white/5 text-center">
          
          {/* Métrica 1 */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] tracking-tight">
              &lt; 5min
            </span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide">
              Cadastro digital
            </span>
          </div>

          {/* Métrica 2 */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-bold text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)] tracking-tight">
              100%
            </span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide">
              Validação IMEI
            </span>
          </div>

          {/* Métrica 3 */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] tracking-tight">
              24/7
            </span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide">
              Suporte ativo
            </span>
          </div>

          {/* Métrica 4 */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-bold text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)] tracking-tight">
              4h
            </span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide">
              Resposta sinistro
            </span>
          </div>

        </div>
      </section>


    </div>
  );
}