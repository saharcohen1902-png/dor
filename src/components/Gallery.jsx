const galleryImages = [
  { src: '/gallery1.png', alt: 'תספורת מדויקת' },
  { src: '/gallery2.png', alt: 'עיצוב מודרני' },
  { src: '/gallery3.png', alt: 'סגנון קלאסי' },
  { src: '/gallery4.png', alt: 'דיוק ומקצועיות' },
  { src: '/gallery5.png', alt: 'חוויית טיפוח', objectPosition: 'center 30%' },
  { src: '/gallery6.png', alt: 'אווירה מקצועית' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 px-4 bg-dark-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          העבודות שלנו
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="relative group overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={img.objectPosition ? { objectPosition: img.objectPosition } : undefined}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/50 transition-colors duration-300 flex items-end">
                <p className="text-white font-medium p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
