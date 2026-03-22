import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import PageTransition from '../components/shared/PageTransition'
import { fetchData } from '../utils/api'

function Home() {
  const [featuredSpot, setFeaturedSpot] = useState(null)
  const [featuredDish, setFeaturedDish] = useState(null)
  const [featuredChronicle, setFeaturedChronicle] = useState(null)

  useEffect(() => {
    fetchData('spots', 500).then((spots) => setFeaturedSpot(spots[0]))
    fetchData('dishes', 500).then((dishes) => setFeaturedDish(dishes[0]))
    fetchData('chronicles', 500).then((chronicles) => setFeaturedChronicle(chronicles[0]))
  }, [])

  return (
    <PageTransition>
      {/* Cinematic Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-serif text-7xl md:text-9xl tracking-tighter text-masa-blanca">
            LA CALLE
          </h1>
        </div>

        {/* Scroll Cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-masa-blanca/80">
          <span className="text-sm uppercase tracking-widest mb-2">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-street text-3xl uppercase tracking-wide mb-8 text-center">
          Featured This Week
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Featured Spot */}
          {featuredSpot && (
            <Link
              to={`/guide`}
              className="group relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800"
            >
              <img
                src={featuredSpot.heroImage}
                alt={featuredSpot.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs uppercase tracking-widest text-cempasuchil">Spot</span>
                <h3 className="font-serif text-2xl text-white mt-1">{featuredSpot.name}</h3>
                <p className="text-white/70 text-sm mt-1">{featuredSpot.city}</p>
              </div>
            </Link>
          )}

          {/* Featured Dish */}
          {featuredDish && (
            <Link
              to={`/anatomy`}
              className="group relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800"
            >
              <img
                src={featuredDish.heroImage}
                alt={featuredDish.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs uppercase tracking-widest text-cempasuchil">Dish</span>
                <h3 className="font-serif text-2xl text-white mt-1">{featuredDish.name}</h3>
                <p className="text-white/70 text-sm mt-1">{featuredDish.translation}</p>
              </div>
            </Link>
          )}

          {/* Featured Chronicle */}
          {featuredChronicle && (
            <Link
              to={`/chronicles`}
              className="group relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800 md:col-span-1"
            >
              <img
                src={featuredChronicle.coverImage}
                alt={featuredChronicle.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs uppercase tracking-widest text-cempasuchil">Chronicle</span>
                <h3 className="font-serif text-2xl text-white mt-1">{featuredChronicle.title}</h3>
                <p className="text-white/70 text-sm mt-1">{featuredChronicle.readingTime}</p>
              </div>
            </Link>
          )}
        </div>
      </section>
    </PageTransition>
  )
}

export default Home
