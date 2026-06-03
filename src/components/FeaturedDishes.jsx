const dishes = [
  {
    name: 'Orange Chicken',
    description: 'Pollo crujiente bañado en salsa agridulce de naranja.',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80&auto=format&fit=crop',
    tag: 'Favorito',
  },
  {
    name: 'Camarones Empanizados',
    description: 'Camarones dorados y crujientes, servidos al estilo wok.',
    image:
      'https://images.unsplash.com/photo-1565680018434-b513d5e261b9?w=600&q=80&auto=format&fit=crop',
    tag: 'Mariscos',
  },
  {
    name: 'Chow Mein Mixto',
    description: 'Fideos salteados con vegetales, pollo y camarones.',
    image:
      'https://images.unsplash.com/photo-1617093720244-37499b4f7e44?w=600&q=80&auto=format&fit=crop',
    tag: 'Clásico',
  },
]

export default function FeaturedDishes() {
  return (
    <section id="destacados" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dragon-red">
            Lo más pedido
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-dragon-black sm:text-4xl">
            Featured Dishes
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-dragon-charcoal/70 sm:text-base">
            Sabores auténticos preparados al momento en nuestro wok.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {dishes.map((dish) => (
            <article
              key={dish.name}
              className="group overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-dragon-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-dragon-black/80 px-3 py-1 text-xs font-semibold text-dragon-cream backdrop-blur-sm">
                  {dish.tag}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-dragon-black sm:text-2xl">
                  {dish.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dragon-charcoal/70">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
