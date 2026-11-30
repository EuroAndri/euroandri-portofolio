const Home = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center" data-aos="fade-up">
        <div className="mx-auto mb-8 h-52 w-40 overflow-hidden rounded-2xl border border-cyan-400/30 bg-white/5 shadow-glow sm:h-64 sm:w-48">
          <img
            src="/images/profile.jpg"
            alt="Foto Euro Andri Setiawan"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          Portofolio
        </span>

        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          <span className="block text-gray-300">Halo, saya</span>
          <span className="text-gradient block">Euro Andri Setiawan</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
          Mahasiswa Teknik Informatika di{' '}
          <span className="font-semibold text-cyan-300">Universitas Kristen Satya Wacana</span>,
          Fakultas Teknologi Informasi.
        </p>

        <p className="mt-3 text-sm text-gray-500">Salatiga, Jawa Tengah</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-bold text-ink shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Lihat Project
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:bg-white/5"
          >
            Hubungi Saya
          </a>
          <a
            href="https://github.com/EuroAndri"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-300 transition hover:text-cyan-300"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Gulir ke bawah"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-gray-500 transition hover:text-cyan-300 sm:flex"
      >
        <span className="h-10 w-6 rounded-full border border-white/20">
          <span className="mx-auto mt-2 h-2 w-1 animate-bounce rounded-full bg-cyan-300" />
        </span>
        Scroll
      </a>
    </section>
  );
};

export default Home;
