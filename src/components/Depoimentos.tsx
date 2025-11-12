export default function Depoimentos() {
  const depoimentos = [
    {
      name: 'Karina',
      role: 'Aluna',
      text: 'As aulas mudaram minha vida! Além de melhorar minha saúde física, encontrei aqui amigos e motivação para seguir em frente.',
      icon: '👩',
    },
    {
      name: 'João',
      role: 'Aluno',
      text: 'O professor é incrível e as atividades são perfeitas para todas as idades. Minha saúde mental melhorou muito!',
      icon: '👨',
    },
    {
      name: 'Maria',
      role: 'Aluna',
      text: 'Projeto maravilhoso que transforma a comunidade. Todos são bem-vindos e o ambiente é muito acolhedor.',
      icon: '👩',
    },
  ];

  return (
    <section className="py-20 bg-gray-100 px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">O que dizem nossos alunos</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((dep, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">{dep.icon}</div>
              <p className="text-gray-600 italic leading-relaxed mb-4">"{dep.text}"</p>
              <p className="font-bold text-gray-800">- {dep.name}</p>
              <p className="text-sm text-gray-500">{dep.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}