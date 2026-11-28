const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', stars: 3, icon: 'html.png' },
      { name: 'CSS', stars: 2, icon: 'css.png' },
      { name: 'React', stars: 2, icon: 'react.png' },
      { name: 'Tailwind', stars: 2, icon: 'tailwind.png' },
    ],
  },
  {
    title: 'Backend & Bahasa',
    skills: [
      { name: 'Java', stars: 1, icon: 'java.png' },
      { name: 'Python', stars: 3, icon: 'python.png' },
      { name: 'PHP', stars: 3, icon: 'php.png' },
      { name: 'Laravel', stars: 3, icon: 'laravel.png' },
      { name: 'C', stars: 2, icon: 'c.png' },
      { name: 'C++', stars: 1, icon: 'cpp.png' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', stars: 3, icon: 'mysql.png' },
      { name: 'Postgre', stars: 3, icon: 'postgresql.png' },
    ],
  },
  {
    title: 'Tools & Desain',
    skills: [
      { name: 'Git', stars: 2, icon: 'git.png' },
      { name: 'Figma', stars: 4, icon: 'figma.png' },
      { name: 'Canva', stars: 4, icon: 'canva.png' },
      { name: 'Google Colab', stars: 2, icon: 'colab.png' },
    ],
  },
];

const TOTAL_STARS = 6;

const renderStars = (count) => '★'.repeat(count) + '☆'.repeat(TOTAL_STARS - count);

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-black/40" data-aos="fade-up">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Keahlian</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Keterampilan</h2>
        <p className="mt-4 text-sm text-gray-500">Bintang menunjukkan tingkat kebiasaan penggunaan.</p>

        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-left text-sm font-semibold uppercase tracking-widest text-gray-500">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="surface flex flex-col items-center p-5 transition hover:-translate-y-1 hover:border-cyan-400/30"
                  >
                    <img
                      src={`/icons/${skill.icon}`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="mb-3 h-12 w-12 object-contain"
                    />
                    <div className="font-semibold text-gray-100">{skill.name}</div>
                    <div
                      className="mt-1 font-mono text-lg tracking-tight text-yellow-400"
                      aria-label={`${skill.stars} dari ${TOTAL_STARS} bintang`}
                    >
                      {renderStars(skill.stars)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
