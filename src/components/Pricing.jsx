const services = [
  {
    name: 'תספורת גבר',
    price: '100',
    image: '/haircut.png',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-dark-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          השירותים שלנו
        </h2>
        <div className="flex justify-center">
          {services.map((service, i) => (
            <a
              key={i}
              href="https://calendar.app.google/vTQfzmRi9pHVFJaN6"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-dark-700 rounded-2xl overflow-hidden hover:ring-2 hover:ring-gold/50 transition-all duration-300 max-w-sm w-full"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-gold text-2xl font-extrabold">{service.price} ש&quot;ח</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
