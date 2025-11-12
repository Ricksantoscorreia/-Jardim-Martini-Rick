import { Leaf } from 'lucide-react';

interface HeaderProps {
  onDoarClick: () => void;
}

export default function Header({ onDoarClick }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <nav className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-green-500" />
          <span className="text-xl font-bold text-green-500">Jardim Martini</span>
        </div>

        <ul className="hidden md:flex list-none gap-8 items-center">
          <li>
            <button onClick={() => scrollToSection('inicio')} className="text-gray-800 font-medium hover:text-green-500 transition">
              Início
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('sobre')} className="text-gray-800 font-medium hover:text-green-500 transition">
              Sobre Nós
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('necessidades')} className="text-gray-800 font-medium hover:text-green-500 transition">
              Necessidades
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('contato')} className="text-gray-800 font-medium hover:text-green-500 transition">
              Contato
            </button>
          </li>
        </ul>

        <button
          onClick={onDoarClick}
          className="bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition transform hover:-translate-y-0.5"
        >
          Doar Agora
        </button>
      </nav>
    </header>
  );
}