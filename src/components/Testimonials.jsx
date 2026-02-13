import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    text: 'אחת התספורות הכי מדויקות שקיבלתי. שירות מקצועי ואווירה רגועה.',
    name: 'דור ת.',
    initial: 'ד',
  },
  {
    text: 'מקום ברמה גבוהה מאוד. רואים שיש ניסיון ויד מקצועית. סוף סוף מצאתי מספרה שאני חוזר אליה קבוע.',
    name: 'עידן י.',
    initial: 'ע',
  },
  {
    text: 'יחס אישי, דיוק בפרטים וגימור נקי. בדיוק מה שאני מחפש במספרה.',
    name: 'טל ק.',
    initial: 'ט',
  },
  {
    text: 'אווירה נעימה ושירות מקצועי מהכניסה ועד היציאה. התספורת יצאה מדויקת, כמו שביקשתי.',
    name: 'רועי ב.',
    initial: 'ר',
  },
  {
    text: 'סטנדרט גבוה של עבודה. מרגישים שמדובר במקום שמכבד את הלקוחות ואת המקצוע.',
    name: 'סהר כ.',
    initial: 'ס',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 px-4 bg-dark-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          לקוחות מספרים
        </h2>

        <div className="relative flex items-center justify-center">
          {/* Prev Arrow */}
          <button
            onClick={prev}
            className="absolute right-0 md:-right-14 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-600 hover:bg-dark-500 flex items-center justify-center text-white transition-colors"
            aria-label="ביקורת קודמת"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Card */}
          <div className="bg-dark-700 rounded-2xl p-8 max-w-lg w-full border border-white/5 relative mx-12 md:mx-0">
            <Quote className="w-10 h-10 text-gold/20 absolute top-6 right-6" />
            <div className="flex gap-1 mb-4 relative z-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-lg leading-relaxed mb-6 text-white/90 italic relative z-10">
              &ldquo;{t.text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-lg">
                {t.initial}
              </div>
              <span className="font-semibold text-white">{t.name}</span>
            </div>
          </div>

          {/* Next Arrow */}
          <button
            onClick={next}
            className="absolute left-0 md:-left-14 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-600 hover:bg-dark-500 flex items-center justify-center text-white transition-colors"
            aria-label="ביקורת הבאה"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                i === current ? 'bg-gold' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`ביקורת ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
