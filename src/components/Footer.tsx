export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-green-400 mb-2">ONG Jardim Martini</h3>
            <p className="text-gray-300">Promovendo saúde e bem-estar para toda a comunidade</p>
          </div>

          <div>
            <h4 className="font-bold text-green-400 mb-3">Contato</h4>
            <p className="text-gray-300 mb-2">WhatsApp: 11 99774-9796</p>
            <p className="text-gray-300">Instagram: @euachoumabsurdo</p>
          </div>

          <div>
            <h4 className="font-bold text-green-400 mb-3">Links Rápidos</h4>
            <a href="#sobre" className="block text-gray-300 hover:text-green-400 mb-2">
              Sobre Nós
            </a>
            <a href="#necessidades" className="block text-gray-300 hover:text-green-400 mb-2">
              Como Ajudar
            </a>
            <a href="#contato" className="block text-gray-300 hover:text-green-400">
              Contato
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; 2024 ONG Jardim Martini. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}