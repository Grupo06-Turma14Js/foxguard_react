import React, { useMemo, useState } from 'react';
import { Search, Eye, Edit3, Trash2, Plus, Shield } from 'lucide-react';

interface Seguro {
  id: number;
  cliente: string;
  aparelho: string;
  valor_apolice: number;
  imei: string;
}

const dadosMockados: Seguro[] = [
  {
    id: 1,
    cliente: 'Kaio Morais',
    aparelho: 'iPhone 15 Pro',
    valor_apolice: 299.90,
    imei: '123456789',
  },
  {
    id: 2,
    cliente: 'Alice Tolosa',
    aparelho: 'MacBook Pro',
    valor_apolice: 599.90,
    imei: '987654321',
  },
  {
    id: 3,
    cliente: 'Isabela Siqueira',
    aparelho: 'iPad Air',
    valor_apolice: 199.90,
    imei: '456123789',
  },
  {
    id: 4,
    cliente: 'Yasmin guidella',
    aparelho: 'iPhone 14 Pro',
    valor_apolice: 279.90,
    imei: '741852963',
  },
  {
    id: 5,
    cliente: 'Marlon Panerari',
    aparelho: 'iPad Pro',
    valor_apolice: 349.90,
    imei: '654987321',
  },
  {
    id: 6,
    cliente: 'Geovana Lima',
    aparelho: 'MacBook Air',
    valor_apolice: 649.90,
    imei: '159357852',
  },
  {
    id: 7,
    cliente: 'Fernanda Lima',
    aparelho: 'MacBook Air',
    valor_apolice: 649.90,
    imei: '159357852',
  },
  {
    id: 8,
    cliente: 'Rafael Souza',
    aparelho: 'MacBook M3',
    valor_apolice: 799.90,
    imei: '357951456',
  },
  {
    id: 9,
    cliente: 'Jorge Augusto',
    aparelho: 'iPhone 13',
    valor_apolice: 249.90,
    imei: '852741963',
  },
];

const Produtos: React.FC = () => {
  const [busca, setBusca] = useState('');

  const segurosFiltrados = useMemo(() => {
    return dadosMockados.filter((seguro) =>
      seguro.cliente.toLowerCase().includes(busca.toLowerCase())
    );
  }, [busca]);

  const definirImagem = (nomeAparelho: string) => {
    const nome = nomeAparelho.toLowerCase();

    if (nome.includes('notebook') || nome.includes('macbook')) {
      return 'https://ik.imagekit.io/yytwlza66/Notebook.png?updatedAt=1779139881758';
    }

    if (nome.includes('smartphone') || nome.includes('iphone')) {
      return 'https://ik.imagekit.io/yytwlza66/smartphone.png?updatedAt=1779139878735';
    }

    if (nome.includes('tablet') || nome.includes('ipad')) {
      return 'https://ik.imagekit.io/yytwlza66/tablet.png?updatedAt=1779139881580';
    }

    return null;
  };

  return (
    <div className="min-h-screen text-white font-inter p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        <header className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          
          <div className="text-center lg:text-left flex-1">
            <h1 className="text-4xl md:text-4xl font-bold tracking-tight text-white">
              Apólices Ativas
            </h1>

            <p className="text-gray-400 mt-2 font-inter lg:whitespace-nowrap">
              Gerencie todas as apólices cadastradas na plataforma FoxGuard.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center lg:justify-end gap-4 w-full">
            
            <div className="relative w-full md:w-80 group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-foxCyan z-10"
                size={20}
              />

              <input
                type="text"
                placeholder="Pesquise por cliente"
                className="w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-foxCyan/50 transition-all font-inter placeholder:text-gray-500 text-sm"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>

            <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-foxBlue to-foxPurple hover:scale-105 transition-all rounded-xl font-bold text-sm shadow-lg shadow-foxBlue/20">
              <Plus size={20} />
              Adicionar Apólice
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {segurosFiltrados.map((seguro) => (
            <div
              key={seguro.id}
              className="bg-foxCard border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm hover:border-foxCyan/30 transition-all group shadow-2xl"
            >
              
              <div className="h-48 bg-black/40 flex items-center justify-center relative overflow-hidden p-4">
                
                {definirImagem(seguro.aparelho) ? (
                  <img
                    src={definirImagem(seguro.aparelho)!}
                    alt={seguro.aparelho}
                    className="w-40 h-40 object-contain transition-transform duration-500 group-hover:scale-110 z-10"
                  />
                ) : (
                  <Shield
                    size={64}
                    strokeWidth={1}
                    className="text-white/10"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-foxCard via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-inter">
                  {seguro.cliente}
                </h3>

                <p className="text-gray-400 text-sm font-inter">
                  {seguro.aparelho}
                </p>

                <p className="text-[11px] text-gray-500 mt-4 font-mono uppercase tracking-tighter">
                  IMEI: {seguro.imei}
                </p>

                <p className="text-foxCyan font-bold text-lg mt-4">
                  R$ {seguro.valor_apolice.toFixed(2)}
                </p>

                <div className="flex justify-between items-center pt-4 border-t border-slate-800 text-sm mt-4">
                  
                  <button className="flex items-center gap-1 text-slate-400 hover:text-foxCyan transition-colors duration-300">
                    <Eye size={16} />
                    <span>Visualizar</span>
                  </button>

                  <button className="flex items-center gap-1 text-slate-400 hover:text-purple-400 transition-colors duration-300">
                    <Edit3 size={16} />
                    <span>Editar</span>
                  </button>

                  <button className="flex items-center gap-1 text-slate-400 hover:text-red-500 transition-colors duration-300">
                    <Trash2 size={16} />
                    <span>Excluir</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Produtos;