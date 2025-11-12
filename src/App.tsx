import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Urgente from './components/Urgente';
import Sobre from './components/Sobre';
import Atividades from './components/Atividades';
import Necessidades from './components/Necessidades';
import Depoimentos from './components/Depoimentos';
import Contato from './components/Contato';
import Footer from './components/Footer';
import ModalDoacao from './components/ModalDoacao';
import ModalPix from './components/ModalPix';

function App() {
  const [showModalDoacao, setShowModalDoacao] = useState(false);
  const [showModalPix, setShowModalPix] = useState(false);
  const [doacoes, setDoacoes] = useState({
    banheiros: 0,
    'guarda-volumes': 0,
    higienizacao: 0,
    equipamentos: 0,
    'saude-mental': 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem('doacoesJardimMartini');
    if (saved) {
      setDoacoes(JSON.parse(saved));
    }
  }, []);

  const handleSalvarDoacao = (valor: number, causa: string) => {
    const novasDoacoes = {
      ...doacoes,
      [causa]: doacoes[causa as keyof typeof doacoes] + valor,
    };
    setDoacoes(novasDoacoes);
    localStorage.setItem('doacoesJardimMartini', JSON.stringify(novasDoacoes));
    setShowModalPix(false);
  };

  return (
    <div className="w-full overflow-x-hidden">
      <Header onDoarClick={() => {}} />
      <Hero />
      <Urgente doacoes={doacoes} />
      <Sobre />
      <Atividades />
      <Necessidades onDoarClick={() => setShowModalDoacao(true)} doacoes={doacoes} />
      <Depoimentos />
      <Contato />
      <Footer />

      {showModalDoacao && (
        <ModalDoacao
          onClose={() => setShowModalDoacao(false)}
          onContinue={() => {
            setShowModalDoacao(false);
            setShowModalPix(true);
          }}
        />
      )}

      {showModalPix && (
        <ModalPix
          onClose={() => setShowModalPix(false)}
          onConfirm={(valor, causa) => handleSalvarDoacao(valor, causa)}
        />
      )}
    </div>
  );
}

export default App;
