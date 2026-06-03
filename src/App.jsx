import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedDishes from './components/FeaturedDishes'
import MenuCategories from './components/MenuCategories'

import About from './components/About'
import Contact from './components/Contact'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="min-h-svh">
      <Header />
      <main>
        <Hero />
        <FeaturedDishes />
        <MenuCategories />
<section id="entradas" className="px-6 py-12 bg-white">
  <h2 className="text-3xl font-bold mb-6">
    Entradas
  </h2>

  <div className="space-y-4">
    <div className="rounded-2xl bg-gray-100 p-4">
      <h3 className="text-xl font-semibold">
        Egg Roll
      </h3>
      <p className="text-gray-500">
        Rollitos fritos crujientes
      </p>
      <p className="mt-2 font-bold">
        L 120
      </p>
    </div>

    <div className="rounded-2xl bg-gray-100 p-4">
      <h3 className="text-xl font-semibold">
        Wantan Frito
      </h3>
      <p className="text-gray-500">
        Wantan relleno y crujiente
      </p>
      <p className="mt-2 font-bold">
        L 140
      </p>
    </div>
  </div>
</section>

<section id="arroz-y-chop-suey" className="px-6 py-12 bg-white">
  <h2 className="text-3xl font-bold mb-6">
    Arroz y Chop Suey
  </h2>

  <div className="space-y-4">
    <div className="rounded-2xl bg-gray-100 p-4">
      <h3 className="text-xl font-semibold">
        Egg Roll
      </h3>
      <p className="text-gray-500">
        Rollitos fritos crujientes
      </p>
      <p className="mt-2 font-bold">
        L 120
      </p>
    </div>

    <div className="rounded-2xl bg-gray-100 p-4">
      <h3 className="text-xl font-semibold">
        Wantan Frito
      </h3>
      <p className="text-gray-500">
        Wantan relleno y crujiente
      </p>
      <p className="mt-2 font-bold">
        L 140
      </p>
    </div>
  </div>
</section>
        <About />
        <Contact />
      </main>
      <FloatingWhatsApp />
    </div>
  )
}
