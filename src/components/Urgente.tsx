interface UrgentProps {
  doacoes: Record<string, number>;
}

export default function Urgente({ doacoes }: UrgentProps) {
  const metas = {
    banheiros: 5000,
    'guarda-volumes': 2500,
    higienizacao: 1500,
    equipamentos: 4000,
    'saude-mental': 2000,
  };

  const totalMeta = Object.values(metas).reduce((a, b) => a + b, 0);
  const totalArrecadado = Object.values(doacoes).reduce((a, b) => a + b, 0);
  const porcentagem = Math.min((totalArrecadado / totalMeta) * 100, 100);

  return (
    <section className="bg-red-600 text-white py-12 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-8 items-center bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-md">
          <div className="text-5xl animate-pulse">⚠️</div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2">Campanha Urgente de Arrecadação</h2>
            <p className="text-lg mb-4">
              Precisamos da sua ajuda para melhorar nossa infraestrutura e continuar atendendo mais de 20 pessoas por dia!
            </p>

            <div className="flex gap-8 mb-4">
              <div>
                <span className="block text-sm opacity-90">Meta Total:</span>
                <span className="text-2xl font-bold">
                  R$ {totalMeta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="block text-sm opacity-90">Arrecadado:</span>
                <span className="text-2xl font-bold">
                  R$ {totalArrecadado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="bg-white bg-opacity-20 h-6 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-yellow-400 to-yellow-300 h-full transition-all duration-1000"
                style={{ width: `${porcentagem}%` }}
              />
            </div>
            <p className="text-sm mt-2">{porcentagem.toFixed(1)}% da meta alcançada</p>
          </div>
        </div>
      </div>
    </section>
  );
}