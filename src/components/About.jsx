const highlights = [
  {
    title: 'Pengembangan perangkat lunak',
    body: 'Membangun aplikasi dan sistem informasi dari ide hingga implementasi.',
  },
  {
    title: 'Pengelolaan data',
    body: 'Bekerja dengan basis data dan struktur data yang rapi serta terukur.',
  },
  {
    title: 'Kolaborasi',
    body: 'Nyaman bekerja secara individu maupun dalam tim, dengan semangat belajar tinggi.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-black/40" data-aos="fade-up">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Perkenalan</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Tentang Saya</h2>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-gray-300 sm:text-lg">
          Saya adalah mahasiswa aktif Program Studi Teknik Informatika di Universitas Kristen Satya
          Wacana yang memiliki ketertarikan tinggi dalam bidang teknologi informasi, khususnya
          pengembangan perangkat lunak, pengelolaan data, dan sistem informasi. Saya memiliki semangat
          belajar yang tinggi, mampu bekerja secara individu maupun tim, serta terbiasa menggunakan
          beberapa bahasa pemrograman seperti Java, Python, SQL, dan lain-lain.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="surface p-5 transition hover:border-cyan-400/30">
              <h3 className="text-sm font-bold text-cyan-300">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
