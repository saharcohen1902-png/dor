import { Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2 text-gold font-bold text-lg">
          <Scissors className="w-5 h-5" />
          DUE HAIR SALON
        </a>
        <p className="text-muted text-sm">
          &copy; {new Date().getFullYear()} DUE HAIR SALON. כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  );
}
