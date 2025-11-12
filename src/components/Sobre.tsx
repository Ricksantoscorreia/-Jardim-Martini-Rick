export default function Sobre() {
  return (
    <section id="sobre" className="py-20 bg-white px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl p-16 flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="text-7xl mb-4">💚</div>
              <p className="text-gray-600 font-semibold">Aula de Exercício Funcional</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Quem Somos</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              A <strong>ONG Jardim Martini</strong> é uma instituição dedicada à promoção da saúde e do bem-estar comunitário. Atendemos pessoas de todas as idades, oferecendo atividades voltadas para a qualidade de vida física e mental.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nossas aulas de funcional acontecem regularmente, com duração de 1 hora, atendendo em média 20 alunos por sessão. O objetivo principal é incentivar hábitos saudáveis, fortalecer vínculos comunitários e proporcionar um espaço de socialização e cuidado.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-100 p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-500">20+</div>
                <div className="text-sm text-gray-600 mt-2">Alunos por Aula</div>
              </div>
              <div className="bg-gray-100 p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-blue-500">1h</div>
                <div className="text-sm text-gray-600 mt-2">Duração das Aulas</div>
              </div>
              <div className="bg-gray-100 p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600 mt-2">Gratuito</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}