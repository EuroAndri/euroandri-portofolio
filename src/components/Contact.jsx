const contacts = [
  {
    label: 'Email',
    value: 'euroandrisetyawan@gmail.com',
    href: 'mailto:euroandrisetyawan@gmail.com',
    icon: '/images/email.png',
  },
  {
    label: 'WhatsApp',
    value: '0813-9179-6301',
    href: 'https://wa.me/6281391796301',
    icon: '/images/wa.png',
  },
  {
    label: 'GitHub',
    value: 'github.com/EuroAndri',
    href: 'https://github.com/EuroAndri',
    icon: null,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black/40" data-aos="fade-up">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Mari terhubung</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Kontak</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-gray-400 sm:text-base">
          Tertarik untuk berkolaborasi atau sekadar ingin berkenalan? Hubungi saya lewat salah satu
          kanal di bawah ini.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              className="surface flex flex-col items-center gap-3 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-glow"
            >
              {contact.icon ? (
                <img src={contact.icon} alt="" aria-hidden="true" className="h-7 w-7 object-contain" />
              ) : (
                <span className="text-lg font-bold text-cyan-300">GH</span>
              )}
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                {contact.label}
              </span>
              <span className="break-all text-sm font-medium text-gray-200">{contact.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
