import { useEffect, useState } from 'react';

const projectData = [
  { name: 'Laundry App', prefix: 'laundry', count: 6 },
  {
    name: 'Aplikasi Mobile Rental PS Neon',
    prefix: 'rentalpsneon',
    count: 11,
    aspect: 'aspect-[9/16]',
    labels: [
      'Tampilan Awal Aplikasi',
      'Halaman Mulai Rental',
      'Pilih Jenis dan Mode Rental',
      'Daftar Transaksi Berjalan',
      'Detail Transaksi dan Timer',
      'Data Penyewa',
      'Form Tambah Penyewa',
      'Data PlayStation',
      'Form Tambah PlayStation',
      'Laporan Pendapatan',
      'Backup dan Restore Data',
    ],
  },
  { name: 'Siasat', prefix: 'siasat', count: 6 },
  { name: 'Toko Cat', prefix: 'tokocat', count: 6 },
];

const Projects = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  return (
    <section id="projects" className="py-20 bg-black text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center" data-aos="fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Karya</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Project</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-400 sm:text-base">
            Kumpulan tampilan aplikasi yang pernah saya kerjakan. Klik gambar untuk melihat lebih besar.
          </p>
        </div>

        {projectData.map((project) => (
          <div key={project.name} className="mt-14" data-aos="fade-up">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <h3 className="text-xl font-semibold text-cyan-300">{project.name}</h3>
              <span className="text-xs uppercase tracking-wider text-gray-500">
                {project.count} tampilan
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: project.count }, (_, i) => {
                const src = `/images/${project.prefix}${i + 1}.png`;
                const alt = project.labels?.[i] ?? `${project.name} tampilan ${i + 1}`;

                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelected({ src, alt })}
                    className="group surface overflow-hidden bg-[#0a0a0a] p-0 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-glow"
                    aria-label={`Perbesar ${alt}`}
                  >
                    <div className={`${project.aspect ?? 'aspect-[4/3]'} w-full overflow-hidden`}>
                      <img
                        src={src}
                        alt={alt}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Tutup gambar"
            onClick={() => setSelected(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition hover:bg-white/10"
          >
            ×
          </button>
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
          <p className="absolute bottom-6 text-sm text-gray-400">{selected.alt}</p>
        </div>
      )}
    </section>
  );
};

export default Projects;
