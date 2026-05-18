import { Heart, Shield } from "lucide-react";

function Footer() {
  const year = 2026;

  const columns = [
    {
      title: "Produtos",
      links: ["Seguro Smartphone", "Seguro Notebook", "Seguro Tablet"],
    },
    {
      title: "Empresa",
      links: ["Quem Somos", "Carreiras", "Blog"],
    },
    {
      title: "Suporte",
      links: ["Central de Ajuda", "Contato", "Sinistros"],
    },
    {
      title: "Legal",
      links: ["Termos de Uso", "Privacidade", "Cookies"],
    },
  ];

  const socials = [
    {
      icon: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
      label: "Instagram",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
      label: "LinkedIn",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
      label: "Twitter",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
      label: "YouTube",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-slate-950 border-t border-white/10">
      
      {/* Glow background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-125 bg-violet-600/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        
        <div className="grid md:grid-cols-[280px_1fr] gap-16">
          
          {/* Brand */}
          <div className="flex flex-col gap-6">
            
            <div className="flex items-center gap-3">
              <div
                className="
                  w-10 h-10
                  rounded-xl
                  bg-linear-to-br
                  from-cyan-400
                  to-violet-600
                  flex items-center justify-center
                "
              >
                <Shield size={20} className="text-white" />
              </div>

              <h1 className="text-xl font-bold text-white">
                <span className="font-extrabold">Fox</span>
                <span className="font-light text-white/80">Guard</span>
              </h1>
            </div>

            <p className="text-sm leading-7 text-white/50 max-w-65">
              Proteção inteligente para dispositivos eletrônicos modernos.
              Desenvolvido pela HexaFox Solutions.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <button
                  key={social.label}
                  className="
                    w-10 h-10
                    rounded-xl
                    bg-white/5
                    border border-white/10
                    flex items-center justify-center
                    hover:bg-violet-600/20
                    transition-all duration-300
                    hover:scale-105
                  "
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="w-5 h-5 object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-white font-semibold mb-5">
                  {column.title}
                </h3>

                <div className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="
                        text-sm
                        text-white/50
                        hover:text-cyan-400
                        transition-all duration-300
                      "
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-12" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm text-white/40">
            © {year} HexaFox Solutions. Todos os direitos reservados.
          </span>

          <span className="flex items-center gap-2 text-sm text-white/40">
            Desenvolvido com{" "}
            <Heart size={14} className="text-pink-500" /> pela HexaFox
            Solutions
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;