import { useState } from 'react';

export default function Contato() {
  const [formData, setFormData] = useState({ nome: '', email: '', telefone: '', mensagem: '' });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <section id="contato" className="py-20 bg-white px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Entre em Contato</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Fale Conosco</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Quer ser voluntário, tirar dúvidas ou conhecer nosso trabalho? Entre em contato!
            </p>

            <div className="bg-gray-50 p-4 rounded-lg mb-6 flex gap-4 items-start">
              <span className="text-2xl">📱</span>
              <div>
                <strong className="block text-gray-800">WhatsApp</strong>
                <a href="https://wa.me/5511997749796" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">
                  11 99774-9796
                </a>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-8 flex gap-4 items-start">
              <span className="text-2xl">📷</span>
              <div>
                <strong className="block text-gray-800">Instagram</strong>
                <a
                  href="https://www.instagram.com/euachoumabsurdo?igsh=MmUxZnNldDA0Y2Rh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:underline"
                >
                  @euachoumabsurdo
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/euachoumabsurdo?igsh=MmUxZnNldDA0Y2Rh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-bold text-center hover:bg-pink-600 transition"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/5511997749796"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 text-white py-3 rounded-lg font-bold text-center hover:bg-green-600 transition"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-gray-100 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Seja um Voluntário</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Seu nome"
                required
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full p-3 border-2 border-white rounded-lg focus:outline-none focus:border-green-500"
              />
              <input
                type="email"
                placeholder="Seu e-mail"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border-2 border-white rounded-lg focus:outline-none focus:border-green-500"
              />
              <input
                type="tel"
                placeholder="Seu telefone"
                required
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                className="w-full p-3 border-2 border-white rounded-lg focus:outline-none focus:border-green-500"
              />
              <textarea
                placeholder="Como você pode ajudar?"
                rows={4}
                required
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                className="w-full p-3 border-2 border-white rounded-lg focus:outline-none focus:border-green-500"
              />
              <button type="submit" className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition">
                Enviar Mensagem
              </button>
            </form>

            {showSuccess && (
              <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg font-semibold text-center">
                ✓ Mensagem enviada com sucesso!
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}