function Sobre() {
  return (
    <main className="bg-[#050816] text-white min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-800/20 blur-[120px] rounded-full"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-zinc-400 mb-6">
            FoxGuard
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Inovando a proteção
          </h1>

          <h2 className="text-4xl md:text-5xl italic text-purple-400 mt-2">
            eletrônica
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto mt-8 text-lg leading-8">
            A FoxGuard nasceu da visão da HexaFox Solutions de transformar o
            mercado de segurança através da tecnologia.
          </p>
        </div>
      </section>

      {/* SOBRE */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
            <img
              src="https://media.discordapp.net/attachments/1489224729452740658/1505976678550339604/time.png?ex=6a0c9593&is=6a0b4413&hm=9d32f04682ee0f69fe618dee692b343115d66dc11b6136c08c7e120b0de5e4c0&=&format=webp&quality=lossless&width=1642&height=864"
              alt="Equipe FoxGuard"
              className="w-full h-[450px] object-cover"
            />
          </div>

          <div className="max-w-4xl mx-auto text-center mt-16">
            <p className="text-2xl md:text-4xl font-semibold leading-relaxed">
              Somos uma equipe apaixonada por{" "}
              <span className="text-cyan-400 italic">tecnologia</span>, dedicada
              à <span className="text-purple-400 italic">segurança</span> e
              movida pela <span className="text-blue-400 italic">inovação</span>
              .
              <span className="text-2xl md:text-4xl font-semibold leading-relaxed">
                {" "}
                Nossa missão é proteger o que mais importa na vida das pessoas:
                seus dispositivos e seus dados.
              </span>
              .
            </p>
          </div>
        </div>
      </section>

      {/* MISSÃO VISÃO VALORES */}
      <section className="bg-[#0A0F24] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="uppercase tracking-[0.2em] text-zinc-500 text-sm">
              HexaFox / FoxGuard
            </p>

            <h2 className="text-4xl font-bold mt-4 italic">Missão, Visão e Valores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARD */}
            <div
              className="relative
      overflow-hidden
      rounded-3xl
      border border-zinc-800
      bg-black
      p-8
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-blue-500"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                🔒
              </div>

              <h3 className="text-2xl font-bold mb-4 italic">Missão</h3>

              <p className="text-zinc-400 leading-7">
                Democratizar o acesso à segurança eletrônica de alta qualidade,
                utilizando tecnologia para oferecer proteção eficiente.
              </p>
            </div>

            {/* CARD */}
            <div
              className="relative
      overflow-hidden
      rounded-3xl
      border border-blue-900/40
      bg-gradient-to-br
      from-black
    via-[#030712]
    to-[#071028]
      p-8
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-cyan-400
      hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6">
                👁️
              </div>

              <h3 className="text-2xl font-bold mb-4 italic">Visão</h3>

              <p className="text-zinc-400 leading-7">
                Ser referência em proteção digital e soluções inteligentes em
                toda América Latina.
              </p>
            </div>

            {/* CARD */}
            <div
              className="relative
overflow-hidden
rounded-3xl
border border-blue-950/40
bg-[#071024]
p-8
transition-all
duration-300
hover:-translate-y-2
hover:border-blue-500
hover:shadow-[0_0_40px_rgba(59,130,246,0.12)]"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
                ⭐
              </div>

              <h3 className="text-2xl font-bold mb-4 italic">Valores</h3>

              <p className="text-zinc-400 leading-7">
                Transparência, inovação contínua e foco total na experiência do
                cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="uppercase tracking-[0.2em] text-zinc-500 text-sm">
              Diferenciais
            </p>

            <h2 className="text-5xl font-bold mt-4 italic">
              Por que escolher a FoxGuard?
            </h2>

            <p className="text-zinc-400 mt-6 max-w-2xl leading-8">
              Tecnologia de ponta aliada a um atendimento humano e dedicado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="">
              <div className="text-4xl mb-6">🛡️</div>

              <h3 className="text-2xl font-semibold mb-4 italic">
                Segurança de dados
              </h3>

              <p className="text-zinc-400 leading-7">
                Criptografia avançada e conformidade com LGPD.
              </p>
            </div>

            <div className="">
              <div className="text-4xl mb-6">⚡</div>

              <h3 className="text-2xl font-semibold mb-4 italic">
                Proteção inteligente
              </h3>

              <p className="text-zinc-400 leading-7">
                IA monitorando padrões e detectando ameaças em tempo real.
              </p>
            </div>

            <div className="">
              <div className="text-4xl mb-6">💻</div>

              <h3 className="text-2xl font-semibold mb-4 italic">
                Plataforma moderna
              </h3>

              <p className="text-zinc-400 leading-7">
                Interface intuitiva desenvolvida com tecnologia de ponta.
              </p>
            </div>

            <div className="">
              <div className="text-4xl mb-6">🚀</div>

              <h3 className="text-2xl font-semibold mb-4 italic">Atendimento ágil</h3>

              <p className="text-zinc-400 leading-7">
                Suporte humanizado com resposta rápida e eficiente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ESTATÍSTICAS */}
      <section className="bg-[#0A0F24] py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div>
            <h2 className="text-5xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.7)]">
              50K+
            </h2>

            <p className="text-zinc-400 mt-4">Clientes protegidos</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]">
              120K+
            </h2>

            <p className="text-zinc-400 mt-4">Dispositivos segurados</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.7)]">
              98%
            </h2>

            <p className="text-zinc-400 mt-4">Taxa de satisfação</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]">
              4.9
            </h2>

            <p className="text-zinc-400 mt-4">Nota no app</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Sobre;
