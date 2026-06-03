import { WHATSAPP_URL } from '../config'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1525755662778-4d77e4f0b2b0?w=1200&q=80&auto=format&fit=crop'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6 sm:pb-12 sm:pt-6">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl sm:aspect-[21/9]">
          <img
            src={HERO_IMAGE}
            alt="Platos de comida china en Dragon Wok"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dragon-black/90 via-dragon-black/40 to-dragon-black/20" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:p-12">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-dragon-cream/90 sm:text-sm">
              Restaurante Chino
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] text-dragon-cream sm:text-5xl md:text-6xl lg:text-7xl">
             Hong Kong Palace
            </h1>
            <p className="mt-3 max-w-md text-base text-dragon-cream/90 sm:text-lg md:text-xl">
              Comida Autentico en Honduras
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-2xl bg-dragon-cream px-6 py-3.5 text-sm font-semibold text-dragon-black shadow-lg transition-all hover:bg-white hover:shadow-xl active:scale-[0.98] sm:text-base"
              >
                View Menu
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-dragon-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-dragon-red-dark hover:shadow-xl active:scale-[0.98] sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-dragon-red/10 blur-3xl"
        aria-hidden
      />
    </section>
  )
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
