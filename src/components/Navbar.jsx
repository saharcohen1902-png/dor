import { Scissors } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <a href="#" className="flex items-center gap-2 text-gold font-bold text-xl">
            <Scissors className="w-5 h-5" />
            DUE HAIR SALON
          </a>
        </div>
      </div>
    </nav>
  );
}
