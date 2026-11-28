const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-gray-500 sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} Euro Andri Setiawan. Dibuat dengan React & Tailwind CSS.</p>
        <a href="#home" className="transition hover:text-cyan-300">
          Kembali ke atas ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
