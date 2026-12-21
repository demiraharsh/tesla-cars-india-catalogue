import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#0B0E12] border-t border-[#2E3135] py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-display font-bold tracking-[0.12em] text-white text-sm">
            TESLA INDIA CATALOGUE
          </span>
          <p className="text-sm text-[#A9ABB1]">
            Unofficial student project, not affiliated with Tesla.
          </p>
        </div>

        <nav aria-label="Footer and Social Links" className="flex flex-wrap items-center gap-6">
          <Link
            href="/tesla-cars-in-india"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            Tesla Cars in India
          </Link>
          <Link
            href="/blog"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            Blog
          </Link>
          <a
            href="https://x.com/Tesla"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            X / Twitter
          </a>
          <a
            href="https://www.instagram.com/teslamotors/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/TeslaMotorsCorp"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            Facebook
          </a>
          <a
            href="https://www.youtube.com/@tesla"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
          >
            YouTube
          </a>
        </nav>
      </div>
    </footer>
  );
}
