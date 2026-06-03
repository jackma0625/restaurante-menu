import { WHATSAPP_URL } from '../config'

const navLinks = [
  { href: '#menu', label: 'Menú' },
  { href: '#destacados', label: 'Destacados' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-dragon-cream-dark/80 bg-dragon-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-display text-2xl font-bold tracking-tight text-dragon-black sm:text-3xl">
            Restaurante Hong Kong
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-dragon-red sm:text-xs">
            Tegucigalpa
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-dragon-charcoal/80 transition-colors hover:text-dragon-red"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-dragon-red px-4 py-2 text-xs font-semibold text-white shadow-md transition-all hover:bg-dragon-red-dark hover:shadow-lg active:scale-[0.98] sm:px-5 sm:text-sm"
        >
          Ordenar
        </a>
      </div>
    </header>
  )
}
