export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="min-h-screen bg-gradient-to-br from-green-500 via-green-400 to-blue-500 flex items-center justify-center text-white text-center relative mt-20"
    >
      <div className="max-w-4xl px-5">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Transformando Vidas Através da Saúde e do Bem-Estar
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light drop-shadow">
          Ajude a ONG Jardim Martini a continuar promovendo qualidade de vida para toda a comunidade
        </p>
        <button
          onClick={() => scrollToSection('necessidades')}
          className="bg-white text-green-500 px-8 md:px-12 py-4 rounded-full text-lg font-bold hover:shadow-xl transition transform hover:-translate-y-1 shadow-lg"
        >
          Faça Sua Doação
        </button>
      </div>
    </section>
  );
}