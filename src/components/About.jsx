export default function About() {
  return (
    <section id="我们" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-dragon-black/5">
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-square md:aspect-auto md:min-h-[320px]">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format&fit=crop"
                alt="Interior de restaurante Dragon Wok"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dragon-black/10 md:bg-none" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dragon-red">
                Sobre nosotros
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-dragon-black sm:text-4xl">
                Tradición y sabor en cada wok
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-dragon-charcoal/80 sm:text-base">
                En Dragon Wok llevamos la auténtica cocina china a Honduras con
                recetas tradicionales, ingredientes frescos y el fuego del wok
                que define cada plato. Desde nuestro Orange Chicken hasta
                camarones empanizados y chow mein, cada orden se prepara al
                momento para que disfrutes una experiencia premium, ya sea en
                local o directo a tu puerta.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-dragon-charcoal/70 sm:text-base">
                Somos tu restaurante de confianza para compartir en familia,
                celebrar o simplemente antojarte de lo mejor de la cocina
                asiática — con el servicio cálido que nos caracteriza.
              </p>
              <div className="mt-6 flex gap-6 border-t border-dragon-cream-dark pt-6">
                <div>
                  <p className="font-display text-2xl font-bold text-dragon-red">15+</p>
                  <p className="text-xs text-dragon-charcoal/60">Años de experiencia</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-dragon-red">50+</p>
                  <p className="text-xs text-dragon-charcoal/60">Platos en menú</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
