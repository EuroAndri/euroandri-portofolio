const education = [
  {
    name: 'Universitas Kristen Satya Wacana',
    detail:
      'Kuliah di Universitas Kristen Satya Wacana, Salatiga sejak tahun 2022 hingga sekarang. Dikenal dengan lingkungan akademik yang dinamis dan suportif.',
    period: '2022 — Sekarang',
    logo: '/images/uksw.jpg',
    alt: 'Logo Universitas Kristen Satya Wacana',
  },
  {
    name: 'Fakultas Teknologi Informasi',
    detail:
      'Program Studi Teknik Informatika yang menekankan pada pengembangan aplikasi, sistem informasi, dan inovasi teknologi digital.',
    period: 'Teknik Informatika',
    logo: '/images/fti.jpg',
    alt: 'Logo Fakultas Teknologi Informasi',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-black" data-aos="fade-up">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Riwayat</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Pendidikan</h2>
        </div>

        <div className="mt-12 space-y-6">
          {education.map((item) => (
            <article
              key={item.name}
              className="surface flex flex-col items-center gap-6 p-6 text-left sm:flex-row sm:p-8"
            >
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-white/5 p-3">
                <img
                  src={item.logo}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {item.period}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
