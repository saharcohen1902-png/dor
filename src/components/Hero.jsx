import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - Mobile */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat md:hidden"
        style={{
          backgroundImage: 'url(/hero-bg-mobile.png)',
          backgroundPosition: 'center top',
        }}
      >
        <div className="absolute inset-0 bg-dark-900/70" />
      </div>
      {/* Background Image - Desktop */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat hidden md:block"
        style={{
          backgroundImage: 'url(/hero-bg.png)',
          backgroundPosition: 'center 20%',
        }}
      >
        <div className="absolute inset-0 bg-dark-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-gold text-lg md:text-xl font-medium mb-2">מספרה לגברים</p>
        <p className="text-white/70 text-base md:text-lg tracking-widest uppercase mb-6">
          DUE HAIR SALON
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
          מסורת של דיוק וסטייל
        </h1>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="https://calendar.app.google/vTQfzmRi9pHVFJaN6"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold hover:bg-gold-light text-dark-900 px-8 py-3.5 rounded-lg font-bold text-lg transition-colors duration-200"
          >
            להזמנת תור
          </a>
          <a
            href="tel:052-5982-003"
            className="flex items-center gap-2 border border-white/30 hover:border-white/60 text-white px-8 py-3.5 rounded-lg font-semibold text-lg transition-colors duration-200"
          >
            <Phone className="w-5 h-5" />
            052-5982-003
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
}
