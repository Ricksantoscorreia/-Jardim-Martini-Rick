export default function Atividades() {
  const atividades = [
    {
      title: 'Treino Funcional',
      desc: 'Exercícios que trabalham o corpo de forma integrada, melhorando força, flexibilidade e coordenação motora.',
      icon: '💪',
      color: 'from-green-50 to-green-100',
    },
    {
      title: 'Bem-Estar Mental',
      desc: 'As atividades em grupo promovem socialização e melhorias significativas na saúde mental dos participantes.',
      icon: '🧠',
      color: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Fortalecimento Comunitário',
      desc: 'Criamos vínculos e promovemos a integração social através do exercício físico coletivo.',
      icon: '🤝',
      color: 'from-purple-50 to-purple-100',
    },
  ];

  return (
    <section className="py-20 bg-gray-100 px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Nossas Atividades</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {atividades.map((atividade, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br ${atividade.color} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3`}
            >
              <div className="text-5xl mb-4">{atividade.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{atividade.title}</h3>
              <p className="text-gray-600 leading-relaxed">{atividade.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}