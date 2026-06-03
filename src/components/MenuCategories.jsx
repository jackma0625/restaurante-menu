const categories = [
  { name: 'Entradas', icon: '🥟', accent: 'from-amber-600/20' },
  { name: 'Arroz y Chop Suey', icon: '🍚', accent: 'from-yellow-700/20' },
  { name: 'Camarones', icon: '🦐', accent: 'from-rose-600/20' },
  { name: 'Pollo', icon: '🍗', accent: 'from-orange-600/20' },
  { name: 'Res', icon: '🥩', accent: 'from-red-800/20' },
  { name: 'Cerdo', icon: '🐷', accent: 'from-pink-800/20' },
  { name: 'Chow Mein', icon: '🍜', accent: 'from-amber-800/20' },
  { name: 'Sopas', icon: '🍲', accent: 'from-stone-600/20' },
  { name: 'Bebidas', icon: '🥤', accent: 'from-emerald-700/20' },
]

export default function MenuCategories() {
  return (
    <section id="menu" className="scroll-mt-20 bg-dragon-black py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dragon-red-light">
            Explora
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-dragon-cream sm:text-4xl">
            Menu Categories
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-dragon-cream/60 sm:text-base">
            Nuestra carta completa — pide por WhatsApp y te asesoramos.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href={`#${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.accent} to-dragon-charcoal p-4 ring-1 ring-white/10 transition-all duration-300 hover:ring-dragon-red/50 hover:shadow-lg hover:shadow-dragon-red/10 sm:rounded-3xl sm:p-6`}
            >
              <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-dragon-red/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
              <span className="text-2xl sm:text-3xl" role="img" aria-hidden>
                {cat.icon}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold leading-tight text-dragon-cream sm:text-lg">
                {cat.name}
              </h3>
              <span className="mt-2 inline-flex items-center text-xs font-medium text-dragon-red-light opacity-0 transition-opacity group-hover:opacity-100 sm:text-sm">
                Ver menú →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
