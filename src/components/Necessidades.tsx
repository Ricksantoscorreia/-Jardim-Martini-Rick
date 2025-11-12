import { useState } from 'react';

interface NecessidadesProps {
  onDoarClick: () => void;
  doacoes: Record<string, number>;
}

export default function Necessidades({ onDoarClick, doacoes }: NecessidadesProps) {
  const [selectedCausa, setSelectedCausa] = useState('');

  const necessidades = [
    {
      id: 'banheiros',
      icon: '🚽',
      title: 'Banheiros Adequados',
      desc: 'Substituir banheiros químicos por instalações permanentes e higiênicas para maior conforto dos alunos.',
      meta: 5000,
    },
    {
      id: 'guarda-volumes',
      icon: '🔐',
      title: 'Guarda-Volumes',
      desc: 'Armários seguros para que os alunos possam guardar seus pertences durante as atividades.',
      meta: 2500,
    },
    {
      id: 'higienizacao',
      icon: '🧴',
      title: 'Material de Higienização',
      desc: 'Álcool em gel, sprays desinfetantes e produtos para higienização dos colchonetes e equipamentos.',
      meta: 1500,
    },
    {
      id: 'equipamentos',
      icon: '💪',
      title: 'Equipamentos de Treino',
      desc: 'Ampliar variedade de aparelhos e materiais: halteres, elásticos, steps, bolas e outros equipamentos.',
      meta: 4000,
    },
    {
      id: 'saude-mental',
      icon: '🧠',
      title: 'Atividades de Saúde Mental',
      desc: 'Investir em workshops, palestras e atividades focadas no bem-estar emocional e mental.',
      meta: 2000,
    },
  ];

  const handleDoar = (causa: string) => {
    setSelectedCausa(causa);
    onDoarClick();
  };

  return (
    <section id="necessidades" className="py-20 bg-white px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Necessidades Urgentes</h2>
        <p className="text-center text-gray-600 text-lg mb-12">
          Cada contribuição nos aproxima de oferecer um serviço ainda melhor para a comunidade
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {necessidades.map((need) => {
            const arrecadado = doacoes[need.id] || 0;
            const porcentagem = Math.min((arrecadado / need.meta) * 100, 100);

            return (
              <div
                key={need.id}
                className="border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">{need.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800">{need.title}</h3>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{need.desc}</p>

                <div className="bg-gray-100 p-4 rounded-lg mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-gray-700">Meta:</span>
                    <span className="text-green-600 font-bold">
                      R$ {need.meta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="bg-white h-3 rounded-full overflow-hidden mb-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-full transition-all duration-1000"
                      style={{ width: `${porcentagem}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">Arrecadado:</span>
                    <span className="text-blue-600 font-bold">
                      R$ {arrecadado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDoar(need.id)}
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition transform hover:-translate-y-1"
                >
                  Doar
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}