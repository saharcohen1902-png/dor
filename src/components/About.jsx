import { Award, UserCheck, Sparkles, Smile } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'ניסיון ומקצועיות',
    description: 'מעל לעשר שנות ניסיון בתחום',
  },
  {
    icon: UserCheck,
    title: 'התאמה אישית לכל לקוח',
    description:
      'אבחון מבנה פנים וסוג שיער כדי ליצור מראה שמחמיא בדיוק לך',
  },
  {
    icon: Sparkles,
    title: 'סטנדרט גבוה של דיוק וניקיון',
    description:
      'כלים מחוטאים, גימור מוקפד ותוצאה שנשארת מסודרת לאורך זמן',
  },
  {
    icon: Smile,
    title: 'אווירה נעימה ושירות מקצועי',
    description:
      'יחס אישי, סבלנות וחוויית טיפוח רגועה מהכניסה ועד היציאה',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-dark-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          למה להסתפר אצלנו?
        </h2>
        <p className="text-muted text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
          אצלנו כל תספורת היא שילוב של דיוק, סטייל ושירות ברמה הגבוהה ביותר
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-dark-700 rounded-2xl p-6 text-center hover:bg-dark-600 transition-colors duration-300 border border-white/5 hover:border-gold/20"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
