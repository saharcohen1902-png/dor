import { Phone, MapPin, Clock, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-dark-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          נתראה במספרה
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Phone */}
          <div className="bg-dark-700 rounded-2xl p-6 text-center border border-white/5">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-bold mb-2">טלפון</h3>
            <a
              href="tel:052-5982-003"
              className="text-gold hover:text-gold-light transition-colors"
            >
              052-5982-003
            </a>
          </div>

          {/* Address */}
          <div className="bg-dark-700 rounded-2xl p-6 text-center border border-white/5">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-bold mb-2">כתובת</h3>
            <p className="text-muted text-sm">ביאליק 45 א׳, רמת השרון</p>
          </div>

          {/* Hours */}
          <div className="bg-dark-700 rounded-2xl p-6 text-center border border-white/5">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-bold mb-2">שעות פעילות</h3>
            <div className="text-muted text-sm space-y-1">
              <p>ראשון: 10:00-18:00</p>
              <p>שלישי-חמישי: 10:00-18:00</p>
              <p>שישי: 10:00-13:30</p>
            </div>
          </div>

          {/* Instagram */}
          <div className="bg-dark-700 rounded-2xl p-6 text-center border border-white/5">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Instagram className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-bold mb-2">אינסטגרם</h3>
            <a
              href="https://instagram.com/due_hair_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors text-sm"
            >
              @due_hair_salon
            </a>
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-dark-700 rounded-2xl p-8 md:p-12 text-center border border-gold/20">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">קבעו תור עכשיו ותיהנו מחוויית טיפוח פרימיום</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://calendar.app.google/vTQfzmRi9pHVFJaN6"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold-light text-dark-900 px-8 py-3.5 rounded-lg font-bold text-lg transition-colors duration-200"
            >
              להזמנת תור
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
